'use client'

import { useState, useTransition } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Venue, upsertVenue, deactivateVenue } from './venue-actions'
import VenueForm from './venue-form' // 잠시 후 생성

export default function VenueTable({ initialVenues, totalCount }: { initialVenues: Venue[], totalCount: number }) {
  const [isPending, startTransition] = useTransition()
  const [showModal, setShowModal] = useState(false)
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null)
  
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

  const handleEdit = (venue: Venue) => {
    setEditingVenue(venue)
    setShowModal(true)
  }

  const handleAddNew = () => {
    setEditingVenue(null)
    setShowModal(true)
  }

  const handleDelete = async (id: number) => {
    if (confirm('정말로 이 공연장을 내림 처리하시겠습니까?')) {
      await deactivateVenue(id)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="공연장 이름으로 검색..."
          className="border px-3 py-2 rounded-md"
          onChange={(e) => handleSearch(e.target.value)}
          defaultValue={searchParams.get('search') || ''}
        />
        <button onClick={handleAddNew} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          + 신규 공연장 등록
        </button>
      </div>

      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">이름</th>
            <th className="border p-2 text-left">주소</th>
            <th className="border p-2 text-left">상태</th>
            <th className="border p-2">작업</th>
          </tr>
        </thead>
        <tbody>
          {initialVenues.map((venue) => (
            <tr key={venue.id}>
              <td className="border p-2">{venue.name}</td>
              <td className="border p-2">{venue.address}</td>
              <td className="border p-2">{venue.is_active ? '활성' : '비활성'}</td>
              <td className="border p-2 text-center">
                <button onClick={() => handleEdit(venue)} className="text-blue-600 hover:underline mr-2">수정</button>
                <button onClick={() => handleDelete(venue.id!)} className="text-red-600 hover:underline">내림</button>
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

      {showModal && (
        <VenueForm
          venue={editingVenue}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
