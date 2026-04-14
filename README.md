# TODOリスト — React 基礎デモ（フェーズ 1）

バックエンドなしで動作する TODO アプリです。  
以下の React の基本概念を段階的に実装しながら学べます。

| 概念 | 実装箇所 |
|---|---|
| `useState` | `App.jsx` — タスク一覧の状態管理 |
| `useRef` | `TodoInput.jsx` — input DOM ノードの参照 |
| `useEffect` | `TodoInput.jsx` — マウント後に自動フォーカス |
| Props（親 → 子） | `App.jsx` → `TodoInput` / `TodoList` |

---

## 目次

1. [プロジェクトの作成](#1-プロジェクトの作成)
2. [不要ファイルの削除](#2-不要ファイルの削除)
3. [スタイルの作成](#3-スタイルの作成)
4. [子コンポーネント：TodoInput](#4-子コンポーネントtodoinput)
5. [子コンポーネント：TodoList](#5-子コンポーネントtodolist)
6. [親コンポーネント：App](#6-親コンポーネントapp)
7. [動作確認](#7-動作確認)
8. [概念解説](#8-概念解説)

---

## 1. プロジェクトの作成

Vite を使って React プロジェクトを作成します。

```bash
npm create vite@latest todo-app -- --template react
cd todo-app
npm install
```

作成後のディレクトリ構成：

```
todo-app/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

---

## 2. 不要ファイルの削除

Vite のデフォルトファイルを削除・整理します。

```bash
rm src/App.css
rm src/assets/react.svg
```

`src/main.jsx` を確認し、`App.css` の import があれば削除します。  
完成形：

```jsx
// src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

コンポーネントを格納するフォルダを作ります。

```bash
mkdir src/components
```

---

## 3. スタイルの作成

`src/index.css` の内容をすべて以下に置き換えます。

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, 'Segoe UI', Roboto, sans-serif;
  background: #f5f5f5;
  color: #333;
}

#root {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 40px 16px;
}

/* ── App ── */
.app {
  width: 100%;
  max-width: 480px;
  font-size: 15px; /* input / button / span すべて継承 */
}

.app h1 {
  margin: 0 0 4px;
  font-size: 28px;
  font-weight: 600;
}

.stats {
  margin: 0 0 20px;
  font-size: 14px;
  color: #888;
}

/* ── TodoInput ── */
.todo-input {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

/* input と button で共通するスタイルをまとめる */
.todo-input input,
.todo-input button {
  padding: 10px 12px;
  font-size: inherit;
}

.todo-input input {
  flex: 1;
  border: 1px solid #ddd;
  outline: none;
  transition: border-color 0.15s;
}

.todo-input input:focus {
  border-color: #6366f1;
}

.todo-input button {
  padding-inline: 18px;
  background: #6366f1;
  color: #fff;
  border: none;
  cursor: pointer;
}

.todo-input button:hover {
  background: #4f46e5;
}

/* ── TodoList ── */
.empty {
  color: #aaa;
  font-size: 14px;
  text-align: center;
  margin-top: 24px;
}

.todo-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.todo-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: #fff;
  border: 1px solid #e5e5e5;
}

.todo-list li.completed span {
  text-decoration: line-through;
  color: #aaa;
}

.todo-list li input[type='checkbox'] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #6366f1;
}

.todo-list li span {
  flex: 1;
}

.todo-list li button {
  padding: 4px 10px;
  font-size: 13px;
  color: #e53e3e;
  background: transparent;
  border: 1px solid #fca5a5;
  cursor: pointer;
}

.todo-list li button:hover {
  background: #fff5f5;
}
```

---

## 4. 子コンポーネント：TodoInput

`src/components/TodoInput.jsx` を新規作成します。

```jsx
import { useState, useEffect, useRef } from 'react'

// 子コンポーネント：入力フォーム
// Props:
//   onAdd(text) — 新しいタスクを追加するコールバック（親から受け取る）
export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  // useRef: input の DOM ノードへの参照を作成する
  // current プロパティに実際の DOM 要素が入る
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
    onAdd(trimmed)           // 親から受け取った関数を呼ぶ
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
```

### ポイント

- `useRef(null)` で作成した `inputRef` を `<input ref={inputRef}>` に渡すと、  
  `inputRef.current` がその DOM 要素になります。
- `useEffect` の第 2 引数 `[]` は「依存なし」を意味し、マウント時の 1 回のみ実行されます。

---

## 5. 子コンポーネント：TodoList

`src/components/TodoList.jsx` を新規作成します。

```jsx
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
          <span>{todo.text}</span>
          <button onClick={() => onDelete(todo.id)}>削除</button>
        </li>
      ))}
    </ul>
  )
}
```

### ポイント

- このコンポーネントは「表示」に徹しており、状態を持ちません。
- `onToggle` / `onDelete` はすべて親から Props として受け取ります。
- `key={todo.id}` はリストのレンダリングに必須です。一意な ID を使います。

---

## 6. 親コンポーネント：App

`src/App.jsx` の内容をすべて以下に置き換えます。

```jsx
import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import './index.css'

// 親コンポーネント：状態をすべて管理し、子に Props で渡す
export default function App() {
  // useState: タスクの配列を状態として管理する
  const [todos, setTodos] = useState([
    { id: 1, text: 'React Hooks を学ぶ', completed: false },
    { id: 2, text: 'Props の使い方を理解する', completed: false },
  ])

  // タスクを追加する
  function addTodo(text) {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ])
  }

  // 完了状態を切り替える
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // タスクを削除する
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

      {/* Props を下に渡す: onAdd → TodoInput */}
      <TodoInput onAdd={addTodo} />

      {/* Props を下に渡す: todos + コールバック → TodoList */}
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  )
}
```

### ポイント

- 状態（`todos`）は**親だけが持つ**。子は Props を通じてのみ状態を読み書きします。
- `setTodos` に関数を渡す `setTodos(prev => ...)` は、  
  前の状態を確実に参照できる安全な更新パターンです。

---

## 7. 動作確認

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開くと以下が確認できます。

- ページを開いた瞬間、入力欄に自動でフォーカスが当たる（`useEffect` + `useRef`）
- テキストを入力して「追加」ボタンを押すとリストに追加される（`useState`）
- チェックボックスをクリックすると取り消し線が入る（Props の `onToggle`）
- 「削除」ボタンで項目が消える（Props の `onDelete`）

---

## 8. 概念解説

### useState

```jsx
const [todos, setTodos] = useState(初期値)
```

- `todos` — 現在の状態値（読み取り専用）
- `setTodos` — 状態を更新する関数（呼ぶと再レンダリングが起きる）
- 状態を直接変更してはいけません。必ず `setTodos` を使います。

### useRef

```jsx
const inputRef = useRef(null)
// ...
<input ref={inputRef} />
// → inputRef.current が <input> DOM 要素になる
```

- DOM 要素への参照を保持します。
- `useRef` の値を変えても再レンダリングは発生しません。

### useEffect

```jsx
useEffect(() => {
  // 副作用の処理
}, [依存配列])
```

| 依存配列 | 実行タイミング |
|---|---|
| なし（省略） | 毎レンダリング後 |
| `[]` | マウント時の 1 回のみ |
| `[value]` | マウント時 ＋ `value` が変わるたび |

### Props（親 → 子）

```
App（状態を持つ）
  ├─→ TodoInput   props: onAdd
  └─→ TodoList    props: todos, onToggle, onDelete
```

データと操作は**上から下へ**のみ流れます。  
子から親の状態を変えたい場合は、親が関数（コールバック）を Props として渡します。
