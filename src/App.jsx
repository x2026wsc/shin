import { useState, useEffect, useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeContext } from './context/ThemeContext'
import * as api from './api'
import TodoPage   from './pages/TodoPage'
import DetailPage from './pages/DetailPage'
import './index.css'

// ThemeToggle は props を受け取らず、useContext で直接読み取る
function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label="テーマ切替">
      {theme === 'light' ? '☾' : '☀'}
    </button>
  )
}

export default function App() {
  const [todos, setTodos] = useState([])

  // useEffect: マウント時に一度だけ全件取得する
  useEffect(() => {
    api.fetchTodos().then(setTodos)
  }, [])

  async function addTodo(text) {
    const todo = await api.createTodo(text)
    setTodos(prev => [...prev, todo])
  }

  async function toggleTodo(id) {
    const updated = await api.patchTodo(id)
    setTodos(prev => prev.map(t => t.id === id ? updated : t))
  }

  async function deleteTodo(id) {
    await api.removeTodo(id)
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const completedCount = todos.filter(t => t.done).length

  return (
    <div className="app">
      {/* ヘッダーはすべてのページで共通表示 */}
      <header className="app-header">
        <div>
          <h1>TODOリスト</h1>
          <p className="stats">{todos.length} 件中 {completedCount} 件完了</p>
        </div>
        <ThemeToggle />
      </header>

      {/* Routes: URL に応じて表示するコンポーネントを切り替える */}
      <Routes>
        <Route
          path="/"
          element={
            <TodoPage
              todos={todos}
              onAdd={addTodo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          }
        />
        <Route
          path="/todos/:id"
          element={<DetailPage />}
        />
      </Routes>
    </div>
  )
}
