'use client';

import { useAuth } from '@/context/AuthContext';
import { users } from '@/lib/users';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (userId: string) => {
    login(userId);
    router.push('/'); // 로그인 후 메인 페이지로 이동
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center mb-8">로그인</h1>
      <div className="bg-white p-8 rounded-lg shadow-md space-y-4">
        <p className="text-center text-gray-600">시나리오를 테스트하기 위해 역할을 선택하세요.</p>
        {users.map((user) => (
          <button
            key={user.id}
            onClick={() => handleLogin(user.id)}
            className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors"
          >
            {user.name} ({user.role})으로 로그인
          </button>
        ))}
      </div>
    </div>
  );
}
