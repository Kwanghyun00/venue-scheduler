'use client';

import dynamic from 'next/dynamic';
import { Event } from '@/lib/types';

// 클라이언트 사이드에서만 렌더링되도록 BookingCalendar를 동적으로 import
const BookingCalendar = dynamic(() => import('@/components/BookingCalendar'), {
  ssr: false, // 서버 사이드 렌더링 비활성화
  loading: () => <div className="h-[600px] bg-gray-200 animate-pulse rounded-lg"></div>
});

interface ClientBookingCalendarWrapperProps {
  events: Event[];
}

const ClientBookingCalendarWrapper: React.FC<ClientBookingCalendarWrapperProps> = ({ events }) => {
  return <BookingCalendar events={events} />;
};

export default ClientBookingCalendarWrapper;
