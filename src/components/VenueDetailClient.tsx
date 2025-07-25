'use client';

import { useState } from 'react';
import { Venue, Event } from '@/lib/types';
import { events } from '@/lib/data'; // This is a mock database. In a real app, you'd use an API.
import ClientBookingCalendarWrapper from '@/components/ClientBookingCalendarWrapper';
import BookingModal from '@/components/BookingModal';
import Image from 'next/image';

interface VenueDetailClientProps {
  venue: Venue;
  initialEvents: Event[];
}

// This component contains all the client-side interactive logic
const VenueDetailClient: React.FC<VenueDetailClientProps> = ({ venue, initialEvents }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEvents, setCurrentEvents] = useState(initialEvents);

  const handleBookingSubmit = (details: {
    type: 'booking' | 'inquiry';
    requester: string;
    title: string;
    date: string;
    contact: string;
  }) => {
    const newEvent: Event = {
      id: `evt-${Date.now()}`,
      venueId: venue.id,
      title: `[${details.type === 'booking' ? '대관' : '답사'}] ${details.title}`,
      start: new Date(details.date),
      end: new Date(details.date), // For simplicity, start and end are the same
      type: details.type,
      requester: `${details.requester} (${details.contact})`,
    };

    // In a real app, you would send this to a server.
    // Here, we're just updating the mock data array.
    events.push(newEvent);
    setCurrentEvents(prevEvents => [...prevEvents, newEvent]);

    alert('신청이 완료되었습니다. 운영자가 확인 후 연락드릴 예정입니다.');
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg mb-8 bg-gray-300">
        {/* 
          To use a real image later, uncomment the block below 
          and ensure venue.image contains a valid URL.
          <Image
            src={venue.image}
            alt={venue.name}
            layout="fill"
            objectFit="cover"
          /> 
        */}
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-8">
            <h1 className="text-4xl font-bold text-white">{venue.name}</h1>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">예약 현황</h2>
            <ClientBookingCalendarWrapper events={currentEvents} />
        </div>
        <div>
            <h2 className="text-2xl font-bold mb-4">공연장 정보</h2>
            <div className="bg-white p-6 rounded-lg shadow">
                <p className="mb-4">{venue.description}</p>
                <p><strong>위치:</strong> {venue.location}</p>
                <p><strong>수용 인원:</strong> 최대 {venue.capacity}명</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full mt-6 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors shadow-lg"
            >
                대관/답사 신청하기
            </button>
        </div>
      </div>
      
      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleBookingSubmit}
        venueName={venue.name}
      />
    </div>
  );
};

export default VenueDetailClient;
