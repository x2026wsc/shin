import TodoInput from '../components/TodoInput'
import TodoList  from '../components/TodoList'

// ページコンポーネント：/ ルートに対応
// App から受け取った状態とコールバックをそのまま子コンポーネントへ渡す
export default function TodoPage({ todos, onAdd, onToggle, onDelete }) {
  return (
    <>
      <TodoInput onAdd={onAdd} />
      <TodoList todos={todos} onToggle={onToggle} onDelete={onDelete} />
    </>
  )
}
