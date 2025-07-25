import { getUserById } from '../components/user-actions'
import UserDetailForm from '../components/user-detail-form'

export default async function UserDetailPage({ params }: { params: { id: string } }) {
  const { user } = await getUserById(params.id)

  if (!user) {
    return <div className="p-8">사용자를 찾을 수 없습니다.</div>
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-4">회원 상세 정보</h1>
      <UserDetailForm user={user} />
    </div>
  )
}
