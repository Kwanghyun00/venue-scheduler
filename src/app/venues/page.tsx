import Link from 'next/link';
import Image from 'next/image';
import { venues } from '@/lib/data';
import { Venue } from '@/lib/types';

const VenueCard = ({ venue }: { venue: Venue }) => (
  <Link href={`/venues/${venue.id}`} className="block border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="relative h-48 w-full">
      <Image
        src={venue.image}
        alt={venue.name}
        layout="fill"
        objectFit="cover"
      />
    </div>
    <div className="p-4">
      <h3 className="text-xl font-bold">{venue.name}</h3>
      <p className="text-gray-600 mt-2 truncate">{venue.description}</p>
      <div className="text-sm text-gray-500 mt-4">
        <span>{venue.location}</span> | <span>최대 {venue.capacity}명</span>
      </div>
    </div>
  </Link>
);

export default function VenuesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">등록된 공연장 목록</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {venues.map((venue) => (
          <VenueCard key={venue.id} venue={venue} />
        ))}
      </div>
    </div>
  );
}
