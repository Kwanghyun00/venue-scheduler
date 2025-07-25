
export type Role = 'organizer' | 'manager';

export interface Venue {
  id: string;
  ownerId: string; // 소유자 ID 추가
  name:string;
  description: string;
  location: string;
  capacity: number;
  image: string;
  bookings: Event[];
}

export interface Event {
  id: string;
  venueId: string;
  title: string;
  start: Date;
  end: Date;
  type: 'booking' | 'inquiry'; // 'booking'은 확정된 대관, 'inquiry'는 사전답사 문의
  requester: string;
}
