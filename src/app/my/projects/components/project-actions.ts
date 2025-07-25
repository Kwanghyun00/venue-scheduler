'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

const supabase = createClient()

export type Project = {
  id?: number
  title: string
  description?: string
}

// 내 프로젝트 목록 조회
export async function getMyProjects() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { projects: [] }

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('organizer_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching projects:', error)
    return { projects: [] }
  }
  return { projects: data }
}

// ID로 내 프로젝트 조회
export async function getMyProjectById(id: number) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { project: null }

    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('organizer_id', user.id)
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching project by id:', error)
        return { project: null }
    }
    return { project: data }
}


// 프로젝트 생성/수정
export async function upsertProject(project: Project) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Authentication required' }

  const projectData = {
    ...project,
    organizer_id: user.id,
  }

  const { data, error } = await supabase.from('projects').upsert(projectData).select().single()

  if (error) {
    console.error('Error upserting project:', error)
    return { error: error.message }
  }

  revalidatePath('/my/projects')
  redirect(`/my/projects`) // 목록 페이지로 리다이렉트
}
