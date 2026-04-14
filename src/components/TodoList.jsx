// 子组件：负责展示 TODO 列表
// Props（从父组件 App 传入）：
//   todos          — TODO 数组 [{ id, text, completed }]
//   onToggle(id)   — 切换完成状态的回调
//   onDelete(id)   — 删除一条 TODO 的回调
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
          <span>{todo.text}</span>
          <button onClick={() => onDelete(todo.id)}>削除</button>
        </li>
      ))}
    </ul>
  )
}
