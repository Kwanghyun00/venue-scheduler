import Link from 'next/link'
import { getMyProjects } from './components/project-actions'

export default async function MyProjectsPage() {
  const { projects } = await getMyProjects()

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">내 프로젝트 관리</h1>
        <Link href="/my/projects/new" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          + 새 프로젝트 등록
        </Link>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <ul className="space-y-4">
          {projects.map(project => (
            <li key={project.id} className="border-b pb-4 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold">{project.title}</h2>
                <p className="text-gray-600 text-sm">{project.description}</p>
              </div>
              <Link href={`/my/projects/${project.id}`} className="text-blue-600 hover:underline">
                수정
              </Link>
            </li>
          ))}
          {projects.length === 0 && (
            <p className="text-gray-500">등록된 프로젝트가 없습니다.</p>
          )}
        </ul>
      </div>
    </div>
  )
}
