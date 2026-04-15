import { Link } from 'react-router-dom'

// 子コンポーネント：タスク一覧の表示
// Props:
//   todos          — タスクの配列 [{ id, text, completed }]
//   onToggle(id)   — 完了状態を切り替えるコールバック（親から受け取る）
//   onDelete(id)   — タスクを削除するコールバック（親から受け取る）
export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty">タスクがありません。追加してみましょう！</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className={todo.completed ? 'completed' : ''}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />
          {/* Link: ページ全体をリロードせずにクライアントサイドで画面遷移する */}
          <Link to={`/todos/${todo.id}`}>{todo.text}</Link>
          <button onClick={() => onDelete(todo.id)}>削除</button>
        </li>
      ))}
    </ul>
  )
}
