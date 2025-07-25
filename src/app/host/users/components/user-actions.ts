'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

const supabase = createClient()

// 회원 목록 조회
export async function getUsers({ search, page = 1, pageSize = 10 }: { search?: string, page?: number, pageSize?: number }) {
  // RLS 정책에 의해 'admin' 권한이 있는 사용자만 조회 가능해야 함
  let query = supabase
    .from('users')
    .select('*', { count: 'exact' })
    .order('id', { ascending: true })

  if (search) {
    query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`)
  }

  const start = (page - 1) * pageSize
  const end = start + pageSize - 1
  query = query.range(start, end)

  const { data, error, count } = await query
  if (error) {
    console.error('Error fetching users:', error)
    return { users: [], count: 0 }
  }
  return { users: data, count }
}

// 특정 회원 정보 조회
export async function getUserById(id: string) {
    const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching user by id:', error)
        return { user: null }
    }
    return { user: data }
}

// 회원 정보 업데이트 (유형, 상태 등)
export async function updateUser(id: string, updates: { user_type?: string, status?: string }) {
    // 중요: 이 액션을 호출할 수 있는 사용자는 'admin'이어야 한다는 것을
    // RLS 또는 서비스 레벨에서 강제해야 합니다.
    const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', id)

    if (error) {
        console.error('Error updating user:', error)
        return { error: error.message }
    }

    revalidatePath(`/host/users`)
    revalidatePath(`/host/users/${id}`)
    return { success: true }
}
