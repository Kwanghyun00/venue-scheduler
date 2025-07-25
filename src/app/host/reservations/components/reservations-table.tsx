'use client'

import { useState, useTransition } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { updateReservationStatus } from './reservation-actions'

// Supabase 조인으로 생성된 타입을 위한 임시 정의
type Reservation = {
  id: number
  created_at: string
  start_time: string
  end_time: string
  status: string
  users: { full_name: string, email: string } | null
  venues: { name: string } | null
}

export default function ReservationsTable({
  initialReservations,
  totalCount,
}: {
  initialReservations: Reservation[]
  totalCount: number
}) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const currentPage = Number(searchParams.get('page')) || 1
  const pageSize = 10
  const totalPages = Math.ceil(totalCount / pageSize)

  const handleFilterChange = (status: string) => {
    const params = new URLSearchParams(searchParams)
    params.set('status', status)
    params.set('page', '1')
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`)
    })
  }

  const handleStatusUpdate = async (id: number, status: 'approved' | 'rejected') => {
    if (confirm(`이 예약을 '${status === 'approved' ? '승인' : '거절'}' 처리하시겠습니까?`)) {
      await updateReservationStatus(id, status)
    }
  }

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', newPage.toString())
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`)
    })
  }

  const statusMap: { [key: string]: string } = {
    pending: '대기중',
    approved: '승인됨',
    rejected: '거절됨',
    canceled: '취소됨',
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-start items-center mb-4">
        <select
          onChange={(e) => handleFilterChange(e.target.value)}
          defaultValue={searchParams.get('status') || 'all'}
          className="border px-3 py-2 rounded-md"
        >
          <option value="all">전체</option>
          <option value="pending">대기중</option>
          <option value="approved">승인됨</option>
          <option value="rejected">거절됨</option>
        </select>
      </div>

      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">공연장</th>
            <th className="border p-2 text-left">신청자</th>
            <th className="border p-2 text-left">예약 시간</th>
            <th className="border p-2 text-left">상태</th>
            <th className="border p-2">작업</th>
          </tr>
        </thead>
        <tbody>
          {initialReservations.map((r) => (
            <tr key={r.id}>
              <td className="border p-2">{r.venues?.name || 'N/A'}</td>
              <td className="border p-2">{r.users?.full_name || r.users?.email || 'N/A'}</td>
              <td className="border p-2">{new Date(r.start_time).toLocaleString()} ~ {new Date(r.end_time).toLocaleString()}</td>
              <td className="border p-2">{statusMap[r.status] || r.status}</td>
              <td className="border p-2 text-center">
                {r.status === 'pending' && (
                  <>
                    <button onClick={() => handleStatusUpdate(r.id, 'approved')} className="bg-green-500 text-white px-3 py-1 rounded-md text-sm hover:bg-green-600 mr-2">승인</button>
                    <button onClick={() => handleStatusUpdate(r.id, 'rejected')} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">거절</button>
                  </>
                )}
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
