'use client';

import { Calendar, dateFnsLocalizer, Event as BigCalendarEvent } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import { ko } from 'date-fns/locale';
import { Event } from '@/lib/types';

const locales = {
  'ko': ko,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date) => startOfWeek(date, { weekStartsOn: 1 }), // 주 시작을 월요일로
  getDay,
  locales,
});

interface BookingCalendarProps {
  events: Event[];
}

const BookingCalendar = ({ events }: BookingCalendarProps) => {
  const calendarEvents: BigCalendarEvent[] = events.map(event => ({
    title: event.title,
    start: event.start,
    end: event.end,
    resource: { type: event.type },
  }));

  return (
    <div className="h-[600px] bg-white p-4 rounded-lg shadow">
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        culture='ko'
        messages={{
            next: "다음",
            previous: "이전",
            today: "오늘",
            month: "월",
            week: "주",
            day: "일",
            agenda: "목록",
            date: "날짜",
            time: "시간",
            event: "이벤트",
        }}
        eventPropGetter={(event) => {
          const style = {
            backgroundColor: event.resource.type === 'booking' ? '#FF9999' : '#FBBF24', // 확정: primary, 문의: amber-400
            borderRadius: '5px',
            opacity: 0.8,
            color: 'black',
            border: '0px',
            display: 'block'
          };
          return { style };
        }}
      />
    </div>
  );
};

export default BookingCalendar;
