'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

const supabase = createClient()

// 예약 목록 조회 (호스트의 공연장에 대한 것만)
export async function getReservations({
  status,
  page = 1,
  pageSize = 10,
}: {
  status?: string
  page?: number
  pageSize?: number
}) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { reservations: [], count: 0 }

  // 1. 호스트가 소유한 공연장 ID 목록을 가져옵니다.
  const { data: hostVenues, error: venueError } = await supabase
    .from('venues')
    .select('id')
    .eq('host_id', user.id)

  if (venueError || !hostVenues) {
    console.error('Error fetching host venues:', venueError)
    return { reservations: [], count: 0 }
  }

  const venueIds = hostVenues.map(v => v.id)

  // 2. 해당 공연장 ID에 대한 예약 목록을 쿼리합니다.
  let query = supabase
    .from('reservations')
    .select(`
      *,
      users ( full_name, email ),
      venues ( name )
    `, { count: 'exact' })
    .in('venue_id', venueIds)
    .order('created_at', { ascending: false })

  if (status && status !== 'all') {
    query = query.eq('status', status)
  }

  const start = (page - 1) * pageSize
  const end = start + pageSize - 1
  query = query.range(start, end)

  const { data, error, count } = await query

  if (error) {
    console.error('Error fetching reservations:', error)
    return { reservations: [], count: 0 }
  }

  return { reservations: data, count }
}

// 예약 상태 변경 (승인/거절)
export async function updateReservationStatus(id: number, newStatus: 'approved' | 'rejected') {
  // TODO: 이 예약을 변경할 권한이 있는지 서버에서 한 번 더 확인하는 로직 추가 (RLS 외에)
  const { error } = await supabase
    .from('reservations')
    .update({ status: newStatus })
    .eq('id', id)

  if (error) {
    console.error('Error updating reservation status:', error)
    return { error: error.message }
  }

  revalidatePath('/host/reservations')
  return { success: true }
}
