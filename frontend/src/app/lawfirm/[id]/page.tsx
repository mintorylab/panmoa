'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';

const lawfirmDatabase: Record<string, any> = {
  'justice-law-001': {
    id: 'justice-law-001',
    name: '법무법인 정의',
    established: '2010년',
    lawyers: 25,
    specialties: ['기업법무', '형사법', '민사소송', '부동산법', '노동법'],
    address: '서울시 강남구 테헤란로 123',
    phone: '02-1234-5678',
    description: '기업법무와 형사법 분야의 전문성을 바탕으로 고객에게 최상의 법률 서비스를 제공하는 로펌입니다. 15년간의 풍부한 경험과 전문 변호사진을 통해 다양한 법률 문제를 해결해드립니다.',
    achievements: [
      '대법원 2023도1234 횡령 사건 무죄 판결',
      '기업법무 분야 우수 로펌 선정 (2022)',
      '형사법 분야 95% 이상 성공률',
      '500여 건 이상의 성공 사례'
    ],
    lawyers_list: [
      {
        id: 'kim-lawyer-001',
        name: '김법무 변호사',
        position: '대표변호사',
        specialties: ['기업법무', '형사법']
      },
      {
        id: 'park-lawyer-002',
        name: '박법률 변호사',
        position: '파트너변호사',
        specialties: ['민사소송', '부동산법']
      }
    ],
    services: [
      { name: '기업법무 자문', price: '월 100만원부터' },
      { name: '형사사건 변론', price: '사건당 300만원부터' },
      { name: '민사소송 대리', price: '사건당 200만원부터' },
      { name: '계약서 검토', price: '건당 50만원부터' }
    ]
  }
};

export default function LawfirmPage() {
  const params = useParams();
  const firmId = params.id as string;
  const firm = lawfirmDatabase[firmId];

  if (!firm) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-gray-600 mb-6">로펌을 찾을 수 없습니다.</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-4 shadow-lg">
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:opacity-80 transition-opacity">
            판례모아
          </Link>
          <nav>
            <ul className="flex space-x-8">
              <li><Link href="/#search" className="hover:opacity-80 transition-opacity">검색</Link></li>
              <li><Link href="/review" className="hover:opacity-80 transition-opacity">재판 후기</Link></li>
              <li><Link href="/about" className="hover:opacity-80 transition-opacity">서비스 소개</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 py-12">
        {/* 로펌 헤더 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-800 to-purple-800 px-8 py-12">
            <div className="flex items-center gap-8">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-blue-800 text-4xl font-bold shadow-lg">
                ⚖️
              </div>
              <div className="text-white">
                <h1 className="text-4xl font-bold mb-2">{firm.name}</h1>
                <div className="flex items-center gap-6 text-lg opacity-90">
                  <span>설립 {firm.established}</span>
                  <span>변호사 {firm.lawyers}명</span>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                    📍 {firm.address}
                  </span>
                  <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                    📞 {firm.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              {firm.description}
            </p>
            
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">전문 분야</h3>
              <div className="flex flex-wrap gap-3">
                {firm.specialties.map((specialty: string, index: number) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 주요 실적 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">주요 실적</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {firm.achievements.map((achievement: string, index: number) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                <span className="text-green-600 text-xl">🏆</span>
                <span className="text-gray-800 font-medium">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 소속 변호사 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">소속 변호사</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {firm.lawyers_list.map((lawyer: any, index: number) => (
              <Link
                key={index}
                href={`/lawyer/${lawyer.id}`}
                className="p-6 border border-gray-200 rounded-lg hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {lawyer.name[0]}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{lawyer.name}</h3>
                    <p className="text-blue-600 font-medium">{lawyer.position}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {lawyer.specialties.map((specialty: string, specIndex: number) => (
                    <span key={specIndex} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {specialty}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 서비스 및 수임료 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">서비스 및 수임료</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {firm.services.map((service: any, index: number) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.name}</h3>
                <p className="text-blue-600 font-bold">{service.price}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-300 rounded-lg">
            <p className="text-yellow-800 text-sm">
              💡 위 금액은 참고용이며, 사건의 복잡도와 난이도에 따라 달라질 수 있습니다. 정확한 수임료는 상담을 통해 안내드립니다.
            </p>
          </div>
        </div>

        {/* 상담 신청 */}
        <div className="bg-gradient-to-r from-blue-800 to-purple-800 text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">무료 상담 신청</h2>
          <p className="text-lg opacity-90 mb-6">전문 변호사와 상담받고 최적의 해결책을 찾아보세요</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-white text-blue-800 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              📞 전화 상담 신청
            </button>
            <button className="bg-yellow-400 text-gray-800 px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition-colors">
              💬 온라인 상담
            </button>
            <button className="bg-green-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors">
              📧 이메일 문의
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 