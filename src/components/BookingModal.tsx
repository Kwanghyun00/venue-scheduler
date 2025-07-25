'use client';

import React, { useState } from 'react';
import { Event } from '@/lib/types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (details: {
    type: 'booking' | 'inquiry';
    requester: string;
    title: string;
    date: string;
    contact: string;
  }) => void;
  venueName: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onSubmit, venueName }) => {
  const [type, setType] = useState<'booking' | 'inquiry'>('booking');
  const [requester, setRequester] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [contact, setContact] = useState(''); // 연락처 필드 추가

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requester || !title || !date || !contact) {
      alert('모든 필드를 입력해주세요.');
      return;
    }
    onSubmit({ type, requester, title, date, contact });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">&apos;{venueName}&apos; 대관/답사 신청</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">신청 유형</label>
            <select value={type} onChange={(e) => setType(e.target.value as 'booking' | 'inquiry')} className="shadow border rounded w-full py-2 px-3 text-gray-700">
              <option value="booking">대관 신청</option>
              <option value="inquiry">사전 답사</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="requester" className="block text-gray-700 text-sm font-bold mb-2">팀/단체명</label>
            <input type="text" id="requester" value={requester} onChange={(e) => setRequester(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
          </div>
          <div className="mb-4">
            <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">공연/행사 제목</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
          </div>
          <div className="mb-4">
            <label htmlFor="date" className="block text-gray-700 text-sm font-bold mb-2">희망 날짜</label>
            <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
          </div>
           <div className="mb-6">
            <label htmlFor="contact" className="block text-gray-700 text-sm font-bold mb-2">연락처 (이메일 또는 전화번호)</label>
            <input type="text" id="contact" value={contact} onChange={(e) => setContact(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" placeholder="example@email.com" />
          </div>
          <div className="flex items-center justify-end gap-4">
            <button type="button" onClick={onClose} className="bg-gray-500 text-white font-bold py-2 px-4 rounded hover:bg-gray-600">
              취소
            </button>
            <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded hover:bg-opacity-90">
              신청하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
