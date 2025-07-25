'use client';

import { useState } from 'react';

export default function NewVenuePage() {
  const [venueName, setVenueName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 실제로는 여기서 API를 호출하여 서버에 데이터를 전송합니다.
    alert(`
      공연장 등록 정보 (데모):
      이름: ${venueName}
      설명: ${description}
      위치: ${location}
      수용인원: ${capacity}명
    `);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">새 공연장 등록</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow">
        <div className="mb-6">
          <label htmlFor="venueName" className="block text-gray-700 font-bold mb-2">공연장 이름</label>
          <input
            type="text"
            id="venueName"
            value={venueName}
            onChange={(e) => setVenueName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="description" className="block text-gray-700 font-bold mb-2">상세 설명</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="location" className="block text-gray-700 font-bold mb-2">위치</label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="capacity" className="block text-gray-700 font-bold mb-2">수용 인원</label>
          <input
            type="number"
            id="capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>
        <div className="text-right">
          <button
            type="submit"
            className="bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors"
          >
            등록하기
          </button>
        </div>
      </form>
    </div>
  );
}
