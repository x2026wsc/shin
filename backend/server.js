// =============================================================
// ===== Step 8: 極めてシンプルな Express サーバー =====
// データはメモリ上の配列で管理する（DBなし）
// サーバーを再起動するとデータはリセットされる
// =============================================================

const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3001

// JSON ボディのパースと CORS を有効化
app.use(express.json())
app.use(cors())

// インメモリのデータストア
let todos = []
let nextId = 1

// ===== GET /todos — 全件取得 =====
app.get('/todos', (req, res) => {
  console.log('GET /todos')
  res.json(todos)
})

// ===== POST /todos — 新規追加 =====
app.post('/todos', (req, res) => {
  console.log('POST /todos', req.body)
  const { text } = req.body
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'text は必須です' })
  }
  const todo = { id: nextId++, text: text.trim(), done: false }
  todos.push(todo)
  res.status(201).json(todo)
})

// ===== GET /todos/:id — 1件取得（Step 10: 詳細ページ用） =====
app.get('/todos/:id', (req, res) => {
  console.log(`GET /todos/${req.params.id}`)
  const id = Number(req.params.id)
  const todo = todos.find(t => t.id === id)
  if (!todo) return res.status(404).json({ error: '見つかりません' })
  res.json(todo)
})

// ===== PATCH /todos/:id — 完了状態の切り替え =====
app.patch('/todos/:id', (req, res) => {
  console.log(`PATCH /todos/${req.params.id}`)
  const id = Number(req.params.id)
  const todo = todos.find(t => t.id === id)
  if (!todo) return res.status(404).json({ error: '見つかりません' })
  todo.done = !todo.done
  res.json(todo)
})

// ===== DELETE /todos/:id — 削除 =====
app.delete('/todos/:id', (req, res) => {
  console.log(`DELETE /todos/${req.params.id}`)
  const id = Number(req.params.id)
  const index = todos.findIndex(t => t.id === id)
  if (index === -1) return res.status(404).json({ error: '見つかりません' })
  todos.splice(index, 1)
  res.status(204).send()
})

app.listen(PORT, () => {
  console.log(`サーバー起動: http://localhost:${PORT}`)
})
