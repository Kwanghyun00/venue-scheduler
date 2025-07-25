'use client'

import { useState, useTransition } from 'react'
import { updateUser } from './user-actions'

type User = {
  id: string
  email: string
  full_name: string | null
  user_type: string
  status: string
}

export default function UserDetailForm({ user }: { user: User }) {
  const [isPending, startTransition] = useTransition()
  const [userType, setUserType] = useState(user.user_type)
  const [status, setStatus] = useState(user.status)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(async () => {
      const result = await updateUser(user.id, { user_type: userType, status })
      if (result.error) {
        alert(`오류: ${result.error}`)
      } else {
        alert('사용자 정보가 업데이트되었습니다.')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md max-w-2xl">
      <div className="mb-4">
        <label className="block mb-1 font-medium">이름</label>
        <input type="text" value={user.full_name || ''} disabled className="w-full border px-3 py-2 rounded-md bg-gray-100" />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-medium">이메일</label>
        <input type="email" value={user.email} disabled className="w-full border px-3 py-2 rounded-md bg-gray-100" />
      </div>
      <div className="mb-4">
        <label htmlFor="user_type" className="block mb-1 font-medium">사용자 유형</label>
        <select
          id="user_type"
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="general">일반</option>
          <option value="host">호스트</option>
          <option value="admin">관리자</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="status" className="block mb-1 font-medium">계정 상태</label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="active">활성</option>
          <option value="pending">대기</option>
          <option value="suspended">정지</option>
        </select>
      </div>
      <div className="flex justify-end mt-6">
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700" disabled={isPending}>
          {isPending ? '저장 중...' : '변경사항 저장'}
        </button>
      </div>
    </form>
  )
}
