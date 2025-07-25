import { venues, events } from '@/lib/data';
import VenueDetailClient from '@/components/VenueDetailClient';

// Define a specific props type for this page
interface VenueDetailPageProps {
  params: {
    id: string;
  };
}

// This function runs at build time on the server to generate static pages
export async function generateStaticParams(): Promise<Array<{ id: string }>> {
  return venues.map((venue) => ({
    id: venue.id,
  }));
}

// This is now a Server Component. It fetches data and passes it to the Client Component.
const VenueDetailPage = ({ params }: VenueDetailPageProps) => {
  const venue = venues.find((v) => v.id === params.id);
  const venueEvents = events.filter((e) => e.venueId === params.id);

  if (!venue) {
    return <div>공연장을 찾을 수 없습니다.</div>;
  }

  return <VenueDetailClient venue={venue} initialEvents={venueEvents} />;
};

export default VenueDetailPage;
