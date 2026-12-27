const model = require('../models/recipes.model');

function sendNotFound(res) {
  res.status(404).json({ error: { status: 404, message: 'Recipe not found' } });
}

async function getAll(req, res) {
  const recipes = await model.findAll(req.query.difficulty);
  res.status(200).json({ count: recipes.length, data: recipes });
}

async function getOne(req, res) {
  const recipe = await model.findById(req.params.id);
  if (!recipe) return sendNotFound(res);
  res.status(200).json({ data: recipe });
}

async function create(req, res) {
  const recipe = await model.create(req.body);
  res.status(201).set('Location', `/api/recipes/${recipe.id}`).json({ data: recipe });
}

async function update(req, res) {
  const recipe = await model.update(req.params.id, req.body);
  if (!recipe) return sendNotFound(res);
  res.status(200).json({ data: recipe });
}

async function remove(req, res) {
  const removed = await model.remove(req.params.id);
  if (!removed) return sendNotFound(res);
  res.status(204).end();
}

module.exports = { getAll, getOne, create, update, remove };
