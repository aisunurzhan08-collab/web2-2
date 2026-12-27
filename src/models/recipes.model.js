const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');

const FILE = path.join(__dirname, '../../data/recipes.json');
const DIFFICULTIES = ['easy', 'medium', 'hard'];

const isText = (value) => typeof value === 'string' && value.trim() !== '';

const rules = {
  name: {
    check: isText,
    message: 'name must be a non-empty string'
  },
  cuisine: {
    check: isText,
    message: 'cuisine must be a non-empty string'
  },
  difficulty: {
    check: (value) => DIFFICULTIES.includes(value),
    message: 'difficulty must be one of: ' + DIFFICULTIES.join(', ')
  },
  cookingTime: {
    check: (value) => Number.isInteger(value) && value > 0,
    message: 'cookingTime must be an integer greater than 0'
  }
};

const fields = Object.keys(rules);

function validateRecipe(body, partial) {
  const errors = [];
  for (const field of fields) {
    if (body[field] === undefined) {
      if (!partial) errors.push(`${field} is required`);
    } else if (!rules[field].check(body[field])) {
      errors.push(rules[field].message);
    }
  }
  return errors;
}

function pickFields(body) {
  return Object.fromEntries(
    fields.filter((field) => body[field] !== undefined).map((field) => [field, body[field]])
  );
}

async function writeAll(recipes) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(recipes, null, 2));
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    await writeAll([]);
    return [];
  }
}

async function findAll(difficulty) {
  const recipes = await readAll();
  if (difficulty === undefined) return recipes;
  const wanted = String(difficulty).toLowerCase();
  return recipes.filter((recipe) => recipe.difficulty.toLowerCase() === wanted);
}

async function findById(id) {
  const recipes = await readAll();
  return recipes.find((recipe) => recipe.id === id);
}

async function create(body) {
  const recipes = await readAll();
  const now = new Date().toISOString();
  const recipe = { id: crypto.randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
  recipes.push(recipe);
  await writeAll(recipes);
  return recipe;
}

async function update(id, body) {
  const recipes = await readAll();
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) return null;
  Object.assign(recipe, pickFields(body), { updatedAt: new Date().toISOString() });
  await writeAll(recipes);
  return recipe;
}

async function remove(id) {
  const recipes = await readAll();
  const rest = recipes.filter((recipe) => recipe.id !== id);
  if (rest.length === recipes.length) return false;
  await writeAll(rest);
  return true;
}

module.exports = { validateRecipe, findAll, findById, create, update, remove };
