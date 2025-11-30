// schemas/todoSchemas.js
const { z } = require("zod");

const createTodo = z.object({
  title: z.string(),
  description: z.string().optional(), // allow missing description
});

const updateTodo = z.object({
  id: z.string(),
  title: z.string().optional(),
  description: z.string().optional(),
  completed: z.boolean().optional(),
});

module.exports = {
  createTodo,
  updateTodo,
};
