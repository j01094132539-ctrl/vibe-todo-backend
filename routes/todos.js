const { Router } = require("express");
const Todo = require("../models/Todo");

const router = Router();

router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 }).lean();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: "할 일 목록을 불러오지 못했습니다." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    const todo = await Todo.create({ title });
    res.status(201).json(todo);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: "할 일을 저장하지 못했습니다." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { title } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title },
      { new: true, runValidators: true }
    );
    if (!todo) {
      return res.status(404).json({ error: "할 일을 찾을 수 없습니다." });
    }
    res.json(todo);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ error: "잘못된 할 일 ID입니다." });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: "할 일을 수정하지 못했습니다." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ error: "할 일을 찾을 수 없습니다." });
    }
    res.json(todo);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ error: "잘못된 할 일 ID입니다." });
    }
    res.status(500).json({ error: "할 일을 삭제하지 못했습니다." });
  }
});

module.exports = router;
