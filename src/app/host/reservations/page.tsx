import { getReservations } from './components/reservation-actions'
import ReservationsTable from './components/reservations-table'

export default async function ReservationsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const status = typeof searchParams.status === 'string' ? searchParams.status : 'all'
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1

  const { reservations, count } = await getReservations({ status, page })

  // 타입스크립트가 생성된 타입을 추론할 수 있도록 데이터 가공
  const typedReservations = reservations?.map(r => ({
    ...r,
    users: Array.isArray(r.users) ? r.users[0] : r.users,
    venues: Array.isArray(r.venues) ? r.venues[0] : r.venues,
  })) || []

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-4">예약 관리</h1>
      <ReservationsTable
        initialReservations={typedReservations}
        totalCount={count || 0}
      />
    </div>
  )
}
