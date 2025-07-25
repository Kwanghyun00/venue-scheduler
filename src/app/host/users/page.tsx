import { getUsers } from './components/user-actions'
import UsersTable from './components/users-table'

export default async function UsersPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const search = typeof searchParams.search === 'string' ? searchParams.search : undefined
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1

  const { users, count } = await getUsers({ search, page })

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-4">회원 관리</h1>
      <UsersTable initialUsers={users} totalCount={count || 0} />
    </div>
  )
}
