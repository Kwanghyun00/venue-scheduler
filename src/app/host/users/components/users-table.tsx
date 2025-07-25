'use client'

import { useTransition } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type User = {
  id: string
  email: string
  full_name: string | null
  user_type: string
  status: string
}

export default function UsersTable({ initialUsers, totalCount }: { initialUsers: User[], totalCount: number }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentPage = Number(searchParams.get('page')) || 1
  const pageSize = 10
  const totalPages = Math.ceil(totalCount / pageSize)

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams)
    if (term) {
      params.set('search', term)
    } else {
      params.delete('search')
    }
    params.set('page', '1')
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`)
    })
  }

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', newPage.toString())
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`)
    })
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="이름 또는 이메일로 검색..."
          className="border px-3 py-2 rounded-md"
          onChange={(e) => handleSearch(e.target.value)}
          defaultValue={searchParams.get('search') || ''}
        />
      </div>

      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">이름</th>
            <th className="border p-2 text-left">이메일</th>
            <th className="border p-2 text-left">유형</th>
            <th className="border p-2 text-left">상태</th>
            <th className="border p-2">작업</th>
          </tr>
        </thead>
        <tbody>
          {initialUsers.map((user) => (
            <tr key={user.id}>
              <td className="border p-2">{user.full_name}</td>
              <td className="border p-2">{user.email}</td>
              <td className="border p-2">{user.user_type}</td>
              <td className="border p-2">{user.status}</td>
              <td className="border p-2 text-center">
                <button onClick={() => router.push(`/host/users/${user.id}`)} className="text-blue-600 hover:underline">
                  상세/관리
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-4">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`px-3 py-1 mx-1 rounded ${currentPage === page ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            disabled={isPending}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  )
}
