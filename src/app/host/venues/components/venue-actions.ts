'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

// 타입 정의 (실제로는 types.ts 같은 파일로 분리하는 것이 좋습니다)
export type Venue = {
  id?: number
  name: string
  address: string
  description?: string
  capacity?: number
  is_active?: boolean
}

const supabase = createClient()

// 공연장 목록 조회
export async function getVenues({ search, page = 1, pageSize = 10 }: { search?: string, page?: number, pageSize?: number }) {
  let query = supabase
    .from('venues')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })

  if (search) {
    query = query.ilike('name', `%${search}%`)
  }

  const start = (page - 1) * pageSize
  const end = start + pageSize - 1
  query = query.range(start, end)

  const { data, error, count } = await query

  if (error) {
    console.error('Error fetching venues:', error)
    return { venues: [], count: 0 }
  }

  return { venues: data, count }
}

// 공연장 생성/수정
export async function upsertVenue(venue: Venue) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Authentication required' }

  const venueData = {
    ...venue,
    host_id: user.id,
  }

  const { data, error } = await supabase.from('venues').upsert(venueData).select().single()

  if (error) {
    console.error('Error upserting venue:', error)
    return { error: error.message }
  }

  revalidatePath('/host/venues') // 데이터 변경 후 캐시 무효화
  return { data }
}

// 공연장 '내림' 처리 (소프트 삭제)
export async function deactivateVenue(id: number) {
  const { error } = await supabase
    .from('venues')
    .update({ is_active: false })
    .eq('id', id)

  if (error) {
    console.error('Error deactivating venue:', error)
    return { error: error.message }
  }

  revalidatePath('/host/venues')
  return { success: true }
}
