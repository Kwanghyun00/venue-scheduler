import Link from 'next/link'

export default function MyPageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex">
      <aside className="w-64 bg-gray-50 p-4 border-r min-h-screen">
        <nav>
          <h2 className="font-bold text-lg mb-4">마이페이지</h2>
          <ul>
            <li>
              <Link href="/my/reservations" className="block py-2 px-3 hover:bg-gray-200 rounded">
                대관 신청 내역
              </Link>
            </li>
            <li>
              <Link href="/my/projects" className="block py-2 px-3 hover:bg-gray-200 rounded">
                프로젝트 관리
              </Link>
            </li>
            {/* TODO: Add more links like account settings */}
          </ul>
        </nav>
      </aside>
      <main className="flex-1 bg-white">
        {children}
      </main>
    </div>
  )
}
