import { useState, useEffect, useRef } from 'react'

// 子コンポーネント：入力フォーム
// Props:
//   onAdd(text) — 新しいタスクを追加するコールバック（親から受け取る）
export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  // useRef: input の DOM ノードへの参照を作成する
  const inputRef = useRef(null)

  // useEffect: コンポーネントのマウント後に一度だけ実行される
  // 依存配列が [] なので、再レンダリング時には実行されない
  useEffect(() => {
    inputRef.current.focus()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
    inputRef.current.focus() // 送信後も入力欄にフォーカスを戻す
  }

  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="新しいタスクを入力..."
      />
      <button type="submit">追加</button>
    </form>
  )
}
