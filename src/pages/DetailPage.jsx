import { useParams, useNavigate } from 'react-router-dom'

// ページコンポーネント：/todos/:id ルートに対応
// Props:
//   todos — App が持つタスク配列（id で該当タスクを検索する）
export default function DetailPage({ todos }) {
  // useParams: URL の :id セグメントを文字列として取得する
  const { id } = useParams()

  // useNavigate: 画面遷移を行う関数を返す Hook
  const navigate = useNavigate()

  const todo = todos.find(t => t.id === Number(id))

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
      <p>状態：{todo.completed ? '✅ 完了' : '⬜ 未完了'}</p>
    </div>
  )
}
