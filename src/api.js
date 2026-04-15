// API のベース URL
const BASE = 'http://localhost:3001'

// ===== GET /todos — 全件取得 =====
export async function fetchTodos() {
  const res = await fetch(`${BASE}/todos`)
  return res.json()
}

// ===== GET /todos/:id — 1件取得 =====
export async function fetchTodo(id) {
  const res = await fetch(`${BASE}/todos/${id}`)
  if (!res.ok) return null
  return res.json()
}

// ===== POST /todos — 新規追加 =====
export async function createTodo(text) {
  const res = await fetch(`${BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  return res.json()
}

// ===== PATCH /todos/:id — 完了状態の切り替え =====
export async function patchTodo(id) {
  const res = await fetch(`${BASE}/todos/${id}`, { method: 'PATCH' })
  return res.json()
}

// ===== DELETE /todos/:id — 削除 =====
export async function removeTodo(id) {
  await fetch(`${BASE}/todos/${id}`, { method: 'DELETE' })
}
