# TODOリスト — React 基礎デモ（フェーズ 1 + react-router + バックエンド統合）

以下の React の基本概念を段階的に実装しながら学べます。

| 概念 | 実装箇所 |
|---|---|
| `useState` | `App.jsx` — タスク一覧の状態管理 |
| `useRef` | `TodoInput.jsx` — input DOM ノードの参照 |
| `useEffect` | `TodoInput.jsx` — マウント後に自動フォーカス |
| `useContext` | `ThemeContext.jsx` — ライト / ダークテーマの切替 |
| Props（親 → 子） | `App.jsx` → `TodoInput` / `TodoList` |
| `BrowserRouter` / `Routes` / `Route` | `main.jsx` / `App.jsx` — ルーティング設定 |
| `Link` | `TodoList.jsx` — クライアントサイドナビゲーション |
| `useParams` | `DetailPage.jsx` — URL パラメータの取得 |
| `useNavigate` | `DetailPage.jsx` — プログラムによる画面遷移 |
| `fetch` / `async-await` | `api.js` — REST API との通信 |
| `useEffect`（データ取得） | `App.jsx` / `DetailPage.jsx` — マウント時に API から取得 |

---

## 目次

1. [プロジェクトの作成](#1-プロジェクトの作成)
2. [不要ファイルの削除](#2-不要ファイルの削除)
3. [スタイルの作成](#3-スタイルの作成)
4. [ThemeContext の作成](#4-themecontext-の作成)
5. [子コンポーネント：TodoInput](#5-子コンポーネントtodoinput)
6. [子コンポーネント：TodoList](#6-子コンポーネントtodolist)
7. [親コンポーネント：App](#7-親コンポーネントapp)
8. [エントリーポイント：main.jsx](#8-エントリーポイントmainjsx)
9. [動作確認](#9-動作確認)
10. [概念解説](#10-概念解説)
11. [react-router の追加](#11-react-router-の追加)
12. [バックエンド API との統合](#12-バックエンド-api-との統合)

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

コンポーネントと Context を格納するフォルダを作ります。

```bash
mkdir src/components
mkdir src/context
```

---

## 3. スタイルの作成

`src/index.css` の内容をすべて以下に置き換えます。  
ダークモードは `.dark` クラスの上書きで実現します。

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, 'Segoe UI', Roboto, sans-serif;
}

/* テーマラッパー：ページ全体のレイアウトとベースカラーを担う */
.light, .dark {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 40px 16px;
}

.light { background: #f5f5f5; color: #333; }
.dark  { background: #111827; color: #f3f4f6; }

/* ── App ── */
.app {
  width: 100%;
  max-width: 480px;
  font-size: 15px;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.app-header h1 {
  margin: 0 0 4px;
  font-size: 28px;
  font-weight: 600;
}

.stats {
  margin: 0;
  font-size: 14px;
  color: #888;
}

.theme-toggle {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  padding: 4px;
  line-height: 1;
}

/* ── TodoInput ── */
.todo-input {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.todo-input input,
.todo-input button {
  padding: 10px 12px;
  font-size: inherit;
}

.todo-input input {
  flex: 1;
  border: 1px solid #ddd;
  background: #fff;
  color: #333;
  outline: none;
  transition: border-color 0.15s;
}

.todo-input input:focus { border-color: #6366f1; }

.todo-input button {
  padding-inline: 18px;
  background: #6366f1;
  color: #fff;
  border: none;
  cursor: pointer;
}

.todo-input button:hover { background: #4f46e5; }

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

.todo-list li.completed span { text-decoration: line-through; color: #aaa; }

.todo-list li input[type='checkbox'] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #6366f1;
}

.todo-list li span { flex: 1; }

.todo-list li button {
  padding: 4px 10px;
  font-size: 13px;
  color: #e53e3e;
  background: transparent;
  border: 1px solid #fca5a5;
  cursor: pointer;
}

.todo-list li button:hover { background: #fff5f5; }

/* ── ダークモード上書き ── */
.dark .stats                       { color: #9ca3af; }
.dark .todo-input input            { background: #1f2937; border-color: #4b5563; color: #f3f4f6; }
.dark .todo-input button           { background: #818cf8; }
.dark .todo-input button:hover     { background: #6366f1; }
.dark .todo-list li                { background: #1f2937; border-color: #374151; }
.dark .todo-list li.completed span { color: #6b7280; }
.dark .todo-list li button         { color: #f87171; border-color: #f87171; }
.dark .todo-list li button:hover   { background: #1f1515; }
.dark .empty                       { color: #6b7280; }
```

---

## 4. ThemeContext の作成

`src/context/ThemeContext.jsx` を新規作成します。

```jsx
import { createContext, useState } from 'react'

// 1. Context オブジェクトを作成する
export const ThemeContext = createContext()

// 2. Provider: theme の状態を管理し、ツリー全体に提供する
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}
```

### ポイント

- `createContext()` で Context オブジェクトを作成します。
- `Provider` の `value` に渡したオブジェクトが、ツリー内のどこからでも読み取れます。
- `ThemeContext` を `export` しているのは、子コンポーネントで `useContext(ThemeContext)` を使うためです。
- Provider 内の `<div className={theme}>` でテーマクラスを当て、CSS の `.dark` 上書きが機能します。

---

## 5. 子コンポーネント：TodoInput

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

## 6. 子コンポーネント：TodoList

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

## 7. 親コンポーネント：App

`src/App.jsx` の内容をすべて以下に置き換えます。

```jsx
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

      {/* Props を下に渡す: onAdd → TodoInput */}
      <TodoInput onAdd={addTodo} />

      {/* Props を下に渡す: todos + コールバック → TodoList */}
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}
```

### ポイント

- `ThemeToggle` は `TodoInput` / `TodoList` と**同じ階層**にありますが、テーマのために props を追加する必要がありません。`useContext(ThemeContext)` で Context から直接読み取るためです。

---

## 8. エントリーポイント：main.jsx

`src/main.jsx` を以下に置き換えます。

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
```

### ポイント

- `ThemeProvider` でアプリ全体をラップすることで、ツリー内のどのコンポーネントからでも `useContext(ThemeContext)` が使えるようになります。

---

## 9. 動作確認

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開くと以下が確認できます。

- ページを開いた瞬間、入力欄に自動でフォーカスが当たる（`useEffect` + `useRef`）
- テキストを入力して「追加」ボタンを押すとリストに追加される（`useState`）
- チェックボックスをクリックすると取り消し線が入る（Props の `onToggle`）
- 「削除」ボタンで項目が消える（Props の `onDelete`）
- 右上のアイコンをクリックするとライト / ダークが切り替わる（`useContext`）

---

## 10. 概念解説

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

### useContext

```jsx
// 1. Context を作成
const ThemeContext = createContext()

// 2. Provider で値を提供
<ThemeContext.Provider value={{ theme, toggleTheme }}>
  {children}
</ThemeContext.Provider>

// 3. 任意の子コンポーネントで読み取る
const { theme, toggleTheme } = useContext(ThemeContext)
```

Props を使わずにコンポーネントツリーをまたいで値を共有できます。

### Props（親 → 子）

```
ThemeProvider（Context を提供）
└─ App
   ├─ ThemeToggle   ← props なし、useContext() で読み取る
   ├─ TodoInput     props: onAdd
   └─ TodoList      props: todos, onToggle, onDelete
```

`ThemeToggle` は `TodoInput` / `TodoList` と同じ深さにいますが、テーマのために props を一切追加していません。これが useContext の利点です。

---

## 11. react-router の追加

### ルートの設計

```
/          → TODOリスト（既存）
/todos/:id → タスク詳細ページ（新規）
```

### 11-1. パッケージのインストール

```bash
npm install react-router-dom
```

### 11-2. ページコンポーネント用フォルダの作成

```bash
mkdir src/pages
```

### 11-3. BrowserRouter の追加（src/main.jsx）

アプリ全体を `BrowserRouter` でラップします。  
`ThemeProvider` より外側に置くことで、すべてのコンポーネントでルーター Hooks が使えるようになります。

```jsx
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

### 11-4. ルートテーブルの設定（src/App.jsx）

`TodoInput` / `TodoList` の直接呼び出しを `Routes` + `Route` に置き換えます。  
`todos` の状態は `App` が持ち続け、各ページコンポーネントへ props で渡します。

```jsx
import { Routes, Route } from 'react-router-dom'
import TodoPage   from './pages/TodoPage'
import DetailPage from './pages/DetailPage'

// return 内の JSX:
<Routes>
  <Route
    path="/"
    element={<TodoPage todos={todos} onAdd={addTodo} onToggle={toggleTodo} onDelete={deleteTodo} />}
  />
  <Route
    path="/todos/:id"
    element={<DetailPage todos={todos} />}
  />
</Routes>
```

### 11-5. ページコンポーネントの作成

**src/pages/TodoPage.jsx** — `/` ルートに対応

```jsx
import TodoInput from '../components/TodoInput'
import TodoList  from '../components/TodoList'

export default function TodoPage({ todos, onAdd, onToggle, onDelete }) {
  return (
    <>
      <TodoInput onAdd={onAdd} />
      <TodoList todos={todos} onToggle={onToggle} onDelete={onDelete} />
    </>
  )
}
```

**src/pages/DetailPage.jsx** — `/todos/:id` ルートに対応

```jsx
import { useParams, useNavigate } from 'react-router-dom'

export default function DetailPage({ todos }) {
  // useParams: URL の :id セグメントを取得する
  const { id } = useParams()

  // useNavigate: プログラムで画面遷移する関数を返す
  const navigate = useNavigate()

  const todo = todos.find(t => t.id === Number(id))

  if (!todo) {
    return (
      <div className="todo-detail">
        <p>タスクが見つかりません（id: {id}）</p>
        <button onClick={() => navigate('/')}>一覧に戻る</button>
      </div>
    )
  }

  return (
    <div className="todo-detail">
      {/* navigate(-1) でブラウザ履歴を 1 つ戻る */}
      <button onClick={() => navigate(-1)}>← 戻る</button>
      <h2>{todo.text}</h2>
      <p>状態：{todo.completed ? '✅ 完了' : '⬜ 未完了'}</p>
    </div>
  )
}
```

### 11-6. Link の追加（src/components/TodoList.jsx）

タスク名の `<span>` を `<Link>` に置き換えます。  
`<Link>` はページ全体をリロードせず、クライアントサイドで画面を切り替えます。

```jsx
import { Link } from 'react-router-dom'

// <span>{todo.text}</span> を以下に置き換え:
<Link to={`/todos/${todo.id}`}>{todo.text}</Link>
```

### 概念解説

#### BrowserRouter / Routes / Route

```jsx
// ルーター本体：ブラウザの History API を使って URL を管理する
<BrowserRouter>
  <Routes>
    {/* path に一致したとき element を表示する */}
    <Route path="/"          element={<TodoPage ... />} />
    <Route path="/todos/:id" element={<DetailPage ... />} />
  </Routes>
</BrowserRouter>
```

#### Link

```jsx
// <a href="..."> と同じ見た目だが、ページリロードを行わない
<Link to={`/todos/${todo.id}`}>{todo.text}</Link>
```

#### useParams

```jsx
// URL の :id セグメントの値を文字列で取得する
const { id } = useParams()
// /todos/42 にアクセスしたとき → id === '42'
```

#### useNavigate

```jsx
const navigate = useNavigate()

navigate('/')    // 指定パスへ移動
navigate(-1)     // ブラウザ履歴を 1 つ戻る（ブラウザの「戻る」ボタンと同等）
```

### コンポーネントツリー（更新後）

```
BrowserRouter
└─ ThemeProvider
   └─ App（todos の状態を管理）
      ├─ ThemeToggle          ← useContext
      └─ Routes
         ├─ Route path="/"    → TodoPage
         │    ├─ TodoInput    ← useRef / useEffect
         │    └─ TodoList     ← Link
         └─ Route path="/todos/:id" → DetailPage ← useParams / useNavigate
```

---

## 12. バックエンド API との統合

これまでのデータはすべてフロントエンドのメモリ上にありました。  
このセクションでは Express バックエンドと接続し、操作を REST API 経由に変更します。

### API 設計（todo.yaml）

```
GET    /todos        全件取得
GET    /todos/:id    1件取得
POST   /todos        新規追加   body: { text }
PATCH  /todos/:id    完了トグル
DELETE /todos/:id    削除
```

### 12-1. バックエンドの起動確認

```bash
cd backend
npm install
npm run dev   # http://localhost:3001 で起動
```

データはメモリ管理のため、サーバーを再起動するとリセットされます。

### 12-2. API モジュールの作成（src/api.js）

fetch 呼び出しを1ファイルに集約します。  
`import * as api from './api'` とすることで、どの呼び出しが API 通信かが一目でわかります。

```js
const BASE = 'http://localhost:3001'

export async function fetchTodos() {
  const res = await fetch(`${BASE}/todos`)
  return res.json()
}

export async function fetchTodo(id) {
  const res = await fetch(`${BASE}/todos/${id}`)
  if (!res.ok) return null
  return res.json()
}

export async function createTodo(text) {
  const res = await fetch(`${BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  return res.json()
}

export async function patchTodo(id) {
  const res = await fetch(`${BASE}/todos/${id}`, { method: 'PATCH' })
  return res.json()
}

export async function removeTodo(id) {
  await fetch(`${BASE}/todos/${id}`, { method: 'DELETE' })
}
```

### 12-3. App.jsx の変更

```jsx
import * as api from './api'

export default function App() {
  const [todos, setTodos] = useState([])  // 初期値を空配列に

  // useEffect: マウント時に一度だけ全件取得する
  useEffect(() => {
    api.fetchTodos().then(setTodos)
  }, [])

  async function addTodo(text) {
    const todo = await api.createTodo(text)   // サーバーが採番した id を使う
    setTodos(prev => [...prev, todo])
  }

  async function toggleTodo(id) {
    const updated = await api.patchTodo(id)   // サーバーが done を反転して返す
    setTodos(prev => prev.map(t => t.id === id ? updated : t))
  }

  async function deleteTodo(id) {
    await api.removeTodo(id)
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const completedCount = todos.filter(t => t.done).length  // フィールド名は done
  // ...
}
```

### 12-4. フィールド名の統一（completed → done）

バックエンドのレスポンスは `done` フィールドを使います。  
フロントエンド側も `done` に統一します。

```jsx
// TodoList.jsx
<li className={todo.done ? 'completed' : ''}>
  <input type="checkbox" checked={todo.done} ... />
```

```jsx
// DetailPage.jsx
<p>状態：{todo.done ? '✅ 完了' : '⬜ 未完了'}</p>
```

### 12-5. DetailPage の独立したデータ取得

URL を直接開いたとき `App` の `todos` はまだ空です。  
`DetailPage` が自力で `GET /todos/:id` を呼ぶように変更します。

```jsx
export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [todo, setTodo] = useState(null)

  // useEffect: id が変わるたびに API から1件取得する
  useEffect(() => {
    api.fetchTodo(id).then(setTodo)
  }, [id])

  if (!todo) { ... }
  // ...
}
```

### ポイント

- `api.js` に fetch をまとめることで、各コンポーネントは「何を」するかだけを書けます。
- `async function` + `await` で非同期処理を同期的に読めるコードにします。
- `DetailPage` が独立して API を呼ぶことで、URL を直接開いても正しく表示されます。
- サーバーが ID を採番するため、フロントで `Date.now()` を使う必要がなくなりました。
