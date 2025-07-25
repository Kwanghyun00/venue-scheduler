import Link from 'next/link';
import Image from 'next/image';
import { venues } from '@/lib/data';
import { Venue } from '@/lib/types';
import Fab from '@/components/Fab';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">공연장 스케줄 관리, 이제 간편하게</h1>
        <p className="text-xl text-gray-600">
          공연장 등록부터 대관 신청, 사전 답사 예약 현황까지 한눈에 확인하세요.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link 
            href="/venues" 
            className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-colors shadow-lg"
          >
            공연장 둘러보기
          </Link>
          <Link 
            href="/dashboard" 
            className="bg-gray-700 text-white font-bold py-3 px-8 rounded-full hover:bg-gray-600 transition-colors shadow-lg"
          >
            운영자 대시보드 가기
          </Link>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">등록된 공연장</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {venues.map((venue: Venue, index) => {
            const colors = ['bg-blue-200', 'bg-red-200', 'bg-green-200', 'bg-yellow-200', 'bg-purple-200', 'bg-pink-200'];
            const color = colors[index % colors.length];

            return (
              <Link href={`/venues/${venue.id}`} key={venue.id} className="block group">
                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 ease-in-out transform group-hover:-translate-y-1">
                  <div className={`relative w-full h-56 ${color}`}>
                    {/* 나중에 실제 이미지를 사용하려면 아래 주석을 해제하고 src를 수정하세요. */}
                    {/* <Image
                      src={venue.image}
                      alt={venue.name}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-105"
                    /> */}
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{venue.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">{venue.location}</p>
                    <p className="text-base text-gray-700 leading-relaxed">{venue.description.substring(0, 100)}...</p>
                    <div className="mt-4 text-right">
                      <span className="font-bold text-primary-dark">{venue.capacity.toLocaleString()}명 수용</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <Fab />
    </div>
  );
}
