'use client';

import React from 'react';
import { venues } from '@/lib/data';
import { Venue } from '@/lib/types';
import Link from 'next/link';

const OrganizerDashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight mb-6">전체 공연장 목록</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {venues.map((venue: Venue) => (
          <Link href={`/venues/${venue.id}`} key={venue.id} className="block group">
            <div className="border rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
              <div className="w-full h-48 bg-teal-200">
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
                <p className="text-sm mt-2 text-gray-600">{venue.description.substring(0, 80)}...</p>
                <div className="mt-4 text-right">
                  <span className="font-semibold">{venue.capacity.toLocaleString()}명 수용</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default OrganizerDashboard;
