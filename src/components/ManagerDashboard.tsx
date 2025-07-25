'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { venues } from '@/lib/data';
import { Venue } from '@/lib/types';
import Link from 'next/link';

const ManagerDashboard = () => {
  const { user, login } = useAuth();

  // For demonstration, automatically log in as a manager if no one is logged in.
  useEffect(() => {
    if (!user) {
      login('user-manager-1'); // '김사장'으로 자동 로그인
    }
  }, [user, login]);

  if (!user) {
    return (
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-6">내 공연장 관리</h2>
        <p>로그인이 필요합니다. 잠시만 기다려주세요...</p>
      </div>
    );
  }

  const myVenues = venues.filter((venue) => venue.ownerId === user.id);

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight mb-6">내 공연장 관리</h2>
      {myVenues.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myVenues.map((venue: Venue) => (
            <Link href={`/venues/${venue.id}`} key={venue.id} className="block group">
              <div className="border rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                <div className="w-full h-48 bg-indigo-200">
                  {/* 나중에 실제 이미지를 사용하려면 아래 주석을 해제하고 src를 수정하세요. */}
                  {/* <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-48 object-cover"
                  /> */}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{venue.name}</h3>
                  <p className="text-sm text-gray-500">{venue.location}</p>
                  <div className="mt-4">
                    <h4 className="font-semibold">예약 현황</h4>
                    {venue.bookings.length > 0 ? (
                       <ul className="list-disc list-inside text-sm text-gray-600 mt-2">
                        {venue.bookings.map(b => <li key={b.id}>{b.title} ({b.type})</li>)}
                       </ul>
                    ) : (
                      <p className="text-sm text-gray-500 mt-2">예약된 내역이 없습니다.</p>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p>운영하고 있는 공연장이 없습니다. 새로 등록해보세요.</p>
      )}
    </div>
  );
};

export default ManagerDashboard;
