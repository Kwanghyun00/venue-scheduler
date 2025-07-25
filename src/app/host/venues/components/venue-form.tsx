'use client'

import { useState, useTransition } from 'react'
import { Venue, upsertVenue } from './venue-actions'

export default function VenueForm({ venue, onClose }: { venue: Venue | null, onClose: () => void }) {
  const [isPending, startTransition] = useTransition()
  const [formData, setFormData] = useState<Venue>({
    id: venue?.id,
    name: venue?.name || '',
    address: venue?.address || '',
    description: venue?.description || '',
    capacity: venue?.capacity || 0,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(async () => {
      const result = await upsertVenue(formData)
      if (result.error) {
        alert(`오류: ${result.error}`)
      } else {
        onClose()
      }
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: name === 'capacity' ? Number(value) : value }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-xl font-bold mb-6">{venue ? '공연장 수정' : '신규 공연장 등록'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block mb-1 font-medium">공연장 이름</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full border px-3 py-2 rounded-md" required />
          </div>
          <div className="mb-4">
            <label htmlFor="address" className="block mb-1 font-medium">주소</label>
            <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} className="w-full border px-3 py-2 rounded-md" />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block mb-1 font-medium">상세 설명</label>
            <textarea id="description" name="description" value={formData.description} onChange={handleChange} className="w-full border px-3 py-2 rounded-md" />
          </div>
          <div className="mb-4">
            <label htmlFor="capacity" className="block mb-1 font-medium">수용 인원</label>
            <input type="number" id="capacity" name="capacity" value={formData.capacity} onChange={handleChange} className="w-full border px-3 py-2 rounded-md" />
          </div>
          <div className="flex justify-end gap-4 mt-8">
            <button type="button" onClick={onClose} className="text-gray-600" disabled={isPending}>취소</button>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700" disabled={isPending}>
              {isPending ? '저장 중...' : '저장'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
