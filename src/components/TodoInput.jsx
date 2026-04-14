import { useState, useEffect, useRef } from 'react'

// 子组件：负责输入和提交
// Props（从父组件 App 传入）：
//   onAdd(text) — 新增一条 TODO 的回调
export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  // useRef：获取 input DOM 节点的引用
  const inputRef = useRef(null)

  // useEffect：组件挂载后自动聚焦输入框
  // 依赖数组为 []，表示只在首次渲染后执行一次
  useEffect(() => {
    inputRef.current.focus()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
    inputRef.current.focus() // 提交后重新聚焦，保持流畅输入体验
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
