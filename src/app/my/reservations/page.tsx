import { createClient } from '@/lib/supabase/server'

async function getMyReservations() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('reservations')
    .select(`
      *,
      venues ( name, address )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error(error)
    return []
  }
  return data
}

export default async function MyReservationsPage() {
  const reservations = await getMyReservations()

  const statusMap: { [key: string]: { text: string, color: string } } = {
    pending: { text: '대기중', color: 'bg-yellow-200 text-yellow-800' },
    approved: { text: '승인됨', color: 'bg-green-200 text-green-800' },
    rejected: { text: '거절됨', color: 'bg-red-200 text-red-800' },
    canceled: { text: '취소됨', color: 'bg-gray-200 text-gray-800' },
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">내 대관 신청 내역</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <ul className="space-y-5">
          {reservations.map(r => (
            <li key={r.id} className="border-b pb-5">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">{r.venues?.name}</h2>
                  <p className="text-sm text-gray-500">{r.venues?.address}</p>
                  <p className="text-sm text-gray-600 mt-2">
                    {new Date(r.start_time).toLocaleString()} ~ {new Date(r.end_time).toLocaleString()}
                  </p>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusMap[r.status]?.color || 'bg-gray-200'}`}>
                  {statusMap[r.status]?.text || r.status}
                </span>
              </div>
            </li>
          ))}
          {reservations.length === 0 && (
            <p className="text-gray-500">대관 신청 내역이 없습니다.</p>
          )}
        </ul>
      </div>
    </div>
  )
}
