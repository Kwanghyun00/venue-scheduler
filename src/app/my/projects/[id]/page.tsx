import { getMyProjectById, upsertProject, Project } from '../components/project-actions'

function ProjectForm({ project }: { project: Project | null }) {
  return (
    <form action={upsertProject} className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
      <input type="hidden" name="id" defaultValue={project?.id} />
      <div className="mb-4">
        <label htmlFor="title" className="block mb-1 font-medium">프로젝트 제목</label>
        <input
          id="title"
          name="title"
          defaultValue={project?.title}
          className="w-full border px-3 py-2 rounded-md"
          required
        />
      </div>
      <div className="mb-6">
        <label htmlFor="description" className="block mb-1 font-medium">상세 설명</label>
        <textarea
          id="description"
          name="description"
          defaultValue={project?.description}
          rows={5}
          className="w-full border px-3 py-2 rounded-md"
        />
      </div>
      <div className="flex justify-end">
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
          저장
        </button>
      </div>
    </form>
  )
}

export default async function ProjectEditPage({ params }: { params: { id: string } }) {
  let project: Project | null = null
  if (params.id !== 'new') {
    const projectId = Number(params.id)
    const result = await getMyProjectById(projectId)
    project = result.project
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">
        {params.id === 'new' ? '새 프로젝트 등록' : '프로젝트 정보 수정'}
      </h1>
      <ProjectForm project={project} />
    </div>
  )
}
