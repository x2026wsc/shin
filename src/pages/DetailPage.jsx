import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import * as api from '../api'

// ページコンポーネント：/todos/:id ルートに対応
// todos prop には依存せず、API から直接1件取得する
export default function DetailPage() {
  // useParams: URL の :id セグメントを文字列として取得する
  const { id } = useParams()

  // useNavigate: 画面遷移を行う関数を返す Hook
  const navigate = useNavigate()

  const [todo, setTodo] = useState(null)

  // useEffect: id が変わるたびに API から取得し直す
  useEffect(() => {
    api.fetchTodo(id).then(setTodo)
  }, [id])

  if (!todo) {
    return (
      <div className="todo-detail">
        <p>タスクが見つかりません（id: {id}）</p>
        {/* navigate('/') で特定のパスへ移動 */}
        <button onClick={() => navigate('/')}>一覧に戻る</button>
      </div>
    )
  }

  return (
    <div className="todo-detail">
      {/* navigate(-1) でブラウザの履歴を 1 つ戻る */}
      <button onClick={() => navigate(-1)}>← 戻る</button>
      <h2>{todo.text}</h2>
      <p>状態：{todo.done ? '✅ 完了' : '⬜ 未完了'}</p>
    </div>
  )
}
