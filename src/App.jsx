import { useState, useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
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
  const [todos, setTodos] = useState([
    { id: 1, text: 'React Hooks を学ぶ', completed: false },
    { id: 2, text: 'Props の使い方を理解する', completed: false },
  ])

  function addTodo(text) {
    setTodos(prev => [...prev, { id: Date.now(), text, completed: false }])
  }

  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
    )
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>TODOリスト</h1>
          <p className="stats">{todos.length} 件中 {completedCount} 件完了</p>
        </div>
        <ThemeToggle />
      </header>

      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}
