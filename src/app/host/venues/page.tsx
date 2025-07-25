import { getVenues } from './components/venue-actions'
import VenueTable from './components/venue-table'

export default async function VenuesPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const search = typeof searchParams.search === 'string' ? searchParams.search : undefined
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1
  
  const { venues, count } = await getVenues({ search, page })

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-4">공연장 관리</h1>
      <VenueTable initialVenues={venues} totalCount={count || 0} />
    </div>
  )
}
