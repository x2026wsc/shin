import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import './index.css'

// 父组件：持有全部状态，将数据和操作通过 props 传给子组件
export default function App() {
  // useState：管理 TODO 列表
  const [todos, setTodos] = useState([
    { id: 1, text: 'React Hooks を学ぶ', completed: false },
    { id: 2, text: 'Props の使い方を理解する', completed: false },
  ])

  function addTodo(text) {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ])
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="app">
      <h1>TODOリスト</h1>
      <p className="stats">
        {todos.length} 件中 {completedCount} 件完了
      </p>

      {/* Props 向下传递：onAdd 回调 → TodoInput */}
      <TodoInput onAdd={addTodo} />

      {/* Props 向下传递：todos 数据 + 操作回调 → TodoList */}
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  )
}
