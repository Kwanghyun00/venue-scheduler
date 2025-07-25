'use client';

import React, { useState } from 'react';
import { FaPlus, FaBuilding, FaQuestion } from 'react-icons/fa';

const Fab: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  const handleInquiryClick = (type: string) => {
    alert(`${type} 문의를 시작합니다.`);
    setIsOpen(false);
    // 여기에 실제 문의 페이지로 이동하거나 모달을 띄우는 로직 추가
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="flex flex-col items-end space-y-3 mb-3">
          <button
            className="flex items-center bg-blue-600 text-white rounded-full px-4 py-2 shadow-lg hover:bg-blue-700 transition-colors"
            onClick={() => handleInquiryClick('공연장 등록')}
          >
            <FaBuilding className="mr-2" /> 공연장 등록 문의
          </button>
          <button
            className="flex items-center bg-blue-600 text-white rounded-full px-4 py-2 shadow-lg hover:bg-blue-700 transition-colors"
            onClick={() => handleInquiryClick('서비스')}
          >
            <FaQuestion className="mr-2" /> 서비스 문의
          </button>
        </div>
      )}
      <button
        className="bg-primary text-white p-4 rounded-full shadow-lg hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-75"
        onClick={toggleOpen}
      >
        <FaPlus className="text-2xl" />
      </button>
    </div>
  );
};

export default Fab;
