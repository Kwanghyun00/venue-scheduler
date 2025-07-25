'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
  const { currentViewRole, switchViewRole } = useAuth();

  const roleText = currentViewRole === 'organizer' ? '공연 기획자' : '공연장 운영자';

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800">
          Culink Scheduler
        </Link>
        <nav className="space-x-6 flex items-center">
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
            대시보드
          </Link>
          <Link href="/venues" className="text-gray-600 hover:text-gray-900">
            공연장 목록
          </Link>
          {currentViewRole === 'manager' && (
            <Link href="/venues/new" className="text-gray-600 hover:text-gray-900">
              공연장 등록
            </Link>
          )}
          <button
            onClick={switchViewRole}
            className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition-colors"
          >
            보기 전환: <span className="font-bold">{roleText}</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
