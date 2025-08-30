'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';

// 변호사 데이터베이스
const lawyerDatabase: Record<string, any> = {
  'kim-lawyer-001': {
    id: 'kim-lawyer-001',
    name: '김법무 변호사',
    firm: '법무법인 정의',
    firmId: 'justice-law-001',
    position: '대표변호사 · 파트너',
    experience: '15년',
    registrationYear: '2009년',
    education: '서울대학교 법학과',
    specialties: ['기업법무', '형사법', '횡령사건', '배임사건', '기업 컴플라이언스'],
    description: '기업법무와 형사법 전문가로서 다수의 중요 사건을 성공적으로 처리한 경험을 보유하고 있습니다. 특히 횡령, 배임 등 기업 관련 형사사건에서 탁월한 전문성을 인정받고 있으며, 고객의 권익 보호를 위해 치밀한 법적 분석과 전략적 변론을 제공합니다.',
    avatar: '👨‍💼',
    cases: [
      {
        id: '1',
        title: 'CEO의 회사 자금 개인 사용, 횡령 혐의 무죄 판결',
        caseNumber: '대법원 2023도1234 횡령 사건',
        summary: '회사 자금을 개인적으로 사용한 임원에 대한 횡령죄 성립 여부와 고의성 판단 기준에 관한 중요 판례입니다. 이 사건에서는 특히 임원의 자금 사용 의도와 회사에 대한 손해 발생 여부가 핵심 쟁점으로 다뤄졌습니다.',
        date: '2023년 12월 15일',
        badges: ['commentary', 'legal-rep'],
        isRepresentative: true
      },
      {
        id: '18',
        title: 'M&A 실사 누락으로 인한 손해배상 분쟁',
        caseNumber: '서울중앙지법 2023가합7777 손해배상 사건',
        summary: '기업 인수합병 과정에서 발생한 실사 누락으로 인한 손해배상 청구 사건입니다. 복잡한 M&A 구조에서의 책임 소재를 명확히 하고 합리적인 손해 분담 방안을 도출한 사안입니다.',
        date: '2023년 11월 22일',
        badges: ['legal-rep'],
        isRepresentative: true
      },
      {
        id: '19',
        title: '배임수재 혐의 무죄 판결, 업무 관련성 불인정',
        caseNumber: '대법원 2023도8888 배임수재 사건',
        summary: '회사 임원의 배임수재 혐의에 대해 무죄를 주장하여 1심 무죄 판결을 받은 사건입니다. 수수료 지급의 정당성과 업무 관련성을 치밀하게 입증하여 혐의를 벗겨낸 성공적인 변론이 돋보인 사안입니다.',
        date: '2023년 10월 05일',
        badges: ['legal-rep'],
        isRepresentative: true
      },
      {
        id: '14',
        title: '이사의 배임 거래, 회사 손해 인정',
        caseNumber: '서울중앙지법 2023가합1111 배임 사건',
        summary: '법인 이사가 회사의 이익에 반하는 거래를 체결한 사안에서 배임죄의 성립 요건과 손해 산정 방법에 대한 법리를 명확히 한 판례입니다. 특히 이사의 선관주의의무 위반과 고의성 판단이 주요 쟁점이었습니다.',
        date: '2023년 11월 08일',
        badges: ['commentary'],
        isRepresentative: false
      },
      {
        id: '15',
        title: '은행원의 고객 예금 유용, 업무상 횡령 중형 선고',
        caseNumber: '대법원 2023도2222 업무상횡령 사건',
        summary: '금융회사 직원이 고객 예금을 임의로 사용한 사건에서 업무상 횡령죄의 구성요건과 신뢰관계 파기에 따른 형량 가중 사유를 다룬 중요한 판례입니다. 금융업계의 신뢰도 제고에 중요한 시사점을 제공합니다.',
        date: '2023년 10월 20일',
        badges: ['commentary'],
        isRepresentative: false
      },
      {
        id: '20',
        title: '대규모 건설 계약 해석 분쟁 승소',
        caseNumber: '서울고법 2023나9999 계약분쟁 사건',
        summary: '대규모 건설 프로젝트에서 발생한 계약 해석 분쟁을 성공적으로 해결한 사건입니다. 복잡한 계약 조항의 해석과 이행 불능 사유에 대한 법적 분석으로 의뢰인의 권익을 보호한 대표적인 사례입니다.',
        date: '2023년 09월 18일',
        badges: ['legal-rep'],
        isRepresentative: false
      },
      {
        id: '16',
        title: '대기업 내부통제 시스템 구축 의무 위반 배상 판결',
        caseNumber: '서울고법 2023나4444 기업 컴플라이언스 사건',
        summary: '대기업의 내부통제시스템 구축 의무와 관련하여 이사회의 감시의무 위반에 대한 손해배상책임을 인정한 획기적인 판례입니다. 기업 지배구조 개선에 중요한 법적 기준을 제시한 사안입니다.',
        date: '2023년 09월 14일',
        badges: ['commentary'],
        isRepresentative: false
      },
      {
        id: '21',
        title: '부실기업 회생절차 성공적 완료',
        caseNumber: '서울중앙지법 2023가합1010 기업회생 사건',
        summary: '부실기업의 회생절차에서 채권자 이익 보호와 기업 정상화를 동시에 달성한 성공적인 사례입니다. 이해관계자 간 합의 도출과 합리적인 변제계획 수립에 기여한 전문성이 인정받은 사건입니다.',
        date: '2023년 08월 11일',
        badges: ['legal-rep'],
        isRepresentative: false
      },
      {
        id: '17',
        title: '특경법 위반 고액 피해액 산정 기준 정립',
        caseNumber: '대법원 2023도5555 특경법 위반 사건',
        summary: '특정경제범죄 가중처벌 등에 관한 법률 적용에서 고액의 피해액 산정 기준과 양형 요소에 대한 법리를 정립한 사건입니다. 경제범죄의 엄중 처벌과 피해 회복의 균형점을 제시한 중요한 판례입니다.',
        date: '2023년 08월 30일',
        badges: ['commentary'],
        isRepresentative: false
      },
      {
        id: '22',
        title: '국제거래 조세포탈 혐의 무죄 승소',
        caseNumber: '대법원 2023도1111 조세포탈 사건',
        summary: '복잡한 국제거래 구조에서 발생한 조세포탈 혐의 사건에서 피고인의 선의와 합법성을 입증하여 무죄 판결을 받은 사안입니다. 국제조세법의 전문적 이해와 치밀한 증거 분석이 돋보인 성공 사례입니다.',
        date: '2023년 07월 28일',
        badges: ['legal-rep'],
        isRepresentative: false
      }
    ]
  }
};

// 알림 타입
type NotificationType = 'success' | 'error' | 'info' | 'warning';

export default function LawyerPage() {
  const params = useParams();
  const router = useRouter();
  const lawyerId = params.id as string;
  const lawyer = lawyerDatabase[lawyerId];

  const [isEditMode, setIsEditMode] = useState(false);
  const [representativeCases, setRepresentativeCases] = useState<string[]>([]);
  const [notification, setNotification] = useState<{message: string, type: NotificationType} | null>(null);

  // 대표 사건 초기화
  useEffect(() => {
    if (lawyer) {
      const repCases = lawyer.cases.filter((c: any) => c.isRepresentative).map((c: any) => c.id);
      setRepresentativeCases(repCases);
    }
  }, [lawyer]);

  if (!lawyer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-gray-600 mb-6">변호사를 찾을 수 없습니다.</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  // 통계 계산
  const totalCases = lawyer.cases.length;
  const commentaryCases = lawyer.cases.filter((c: any) => c.badges.includes('commentary')).length;
  const legalRepCases = lawyer.cases.filter((c: any) => c.badges.includes('legal-rep')).length;

  // 사건 클릭 핸들러
  const handleCaseClick = (caseId: string) => {
    if (!isEditMode) {
      router.push(`/case/${caseId}`);
    }
  };

  // 편집 모드 토글
  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
    if (!isEditMode) {
      showNotification('편집 모드가 활성화되었습니다. 사건을 클릭하여 대표 사건을 설정하세요.', 'info');
    } else {
      showNotification('편집이 완료되었습니다.', 'success');
    }
  };

  // 대표 사건 설정/해제
  const toggleRepresentativeCase = (caseId: string, setAsRepresentative: boolean) => {
    if (setAsRepresentative) {
      if (representativeCases.length >= 3) {
        showNotification('대표 사건은 최대 3건까지만 설정할 수 있습니다.', 'error');
        return;
      }
      if (!representativeCases.includes(caseId)) {
        setRepresentativeCases([...representativeCases, caseId]);
        showNotification('대표 사건으로 설정되었습니다.', 'success');
      }
    } else {
      setRepresentativeCases(representativeCases.filter(id => id !== caseId));
      showNotification('대표 사건이 해제되었습니다.', 'info');
    }
  };

  // 알림 표시
  const showNotification = (message: string, type: NotificationType) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // 배지 컴포넌트
  const Badge = ({ type, onClick }: { type: string, onClick?: (e: React.MouseEvent) => void }) => {
    const badgeStyles = {
      commentary: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-600 hover:text-white',
      'legal-rep': 'bg-green-50 text-green-600 border-green-200 hover:bg-green-600 hover:text-white'
    };

    const badgeText = {
      commentary: '해설 제공',
      'legal-rep': '법정대리인'
    };

    return (
      <span 
        className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5 ${badgeStyles[type as keyof typeof badgeStyles]}`}
        onClick={onClick}
      >
        {badgeText[type as keyof typeof badgeText]}
      </span>
    );
  };

  // 알림 아이콘
  const getNotificationIcon = (type: NotificationType) => {
    const icons = {
      success: '✅',
      error: '❌',
      info: 'ℹ️',
      warning: '⚠️'
    };
    return icons[type];
  };

  // 알림 색상
  const getNotificationColor = (type: NotificationType) => {
    const colors = {
      success: 'bg-green-600',
      error: 'bg-red-600',
      info: 'bg-blue-600',
      warning: 'bg-yellow-600'
    };
    return colors[type];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-3xl font-bold hover:opacity-80 transition-opacity">
              판례모아
            </Link>
            <nav>
              <ul className="flex gap-8 text-white">
                <li><Link href="/search" className="hover:opacity-80 transition-opacity">검색</Link></li>
                <li><Link href="/review" className="hover:opacity-80 transition-opacity">트렌딩</Link></li>
                <li><Link href="/review/write" className="hover:opacity-80 transition-opacity">후기 쓰기</Link></li>
                <li><Link href="/about" className="hover:opacity-80 transition-opacity">서비스 소개</Link></li>
                <li><Link href="/login" className="hover:opacity-80 transition-opacity">로그인</Link></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5">
        {/* 변호사 프로필 섹션 */}
        <section className="bg-white py-12 border-b border-gray-200">
          <button 
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 bg-blue-800 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors mb-8"
          >
            ← 뒤로 가기
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-2 flex justify-center lg:justify-start">
              <div className="w-36 h-36 bg-gray-100 rounded-full flex items-center justify-center text-5xl border-3 border-gray-200">
                {lawyer.avatar}
              </div>
            </div>
            <div className="lg:col-span-10 text-center lg:text-left">
              <h1 className="text-4xl font-bold text-blue-800 mb-2">{lawyer.name}</h1>
              <Link 
                href={`/lawfirm/${lawyer.firmId}`}
                className="text-xl text-blue-700 hover:underline font-medium mb-4 inline-block"
              >
                {lawyer.firm}
              </Link>
              <div className="text-gray-600 mb-6">{lawyer.position}</div>
              <div className="flex flex-wrap gap-6 mb-6 justify-center lg:justify-start">
                <div className="flex items-center gap-2 text-gray-600">
                  <strong className="text-gray-800">경력:</strong> {lawyer.experience}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <strong className="text-gray-800">변호사 등록:</strong> {lawyer.registrationYear}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <strong className="text-gray-800">학력:</strong> {lawyer.education}
                </div>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6 max-w-4xl">
                {lawyer.description}
              </p>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {lawyer.specialties.map((specialty: string, index: number) => (
                  <span key={index} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 통계 섹션 */}
        <section className="bg-white py-8 border-b border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">{totalCases}</div>
              <div className="text-gray-600 text-sm">총 관련 사건</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">{commentaryCases}</div>
              <div className="text-gray-600 text-sm">해설 제공</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">{legalRepCases}</div>
              <div className="text-gray-600 text-sm">법정대리인 참여</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">{lawyer.experience}</div>
              <div className="text-gray-600 text-sm">변호사 경력</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">2024.12</div>
              <div className="text-gray-600 text-sm">최근 업데이트</div>
            </div>
          </div>
        </section>

        {/* 대표 사건 섹션 */}
        <section className="py-12">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-400 rounded-xl p-8 mb-8">
            <h2 className="text-3xl font-semibold text-blue-700 mb-4 flex items-center gap-2">
              ⭐ 대표 사건
            </h2>
            <p className="text-blue-600 text-center mb-6 italic">
              {lawyer.name}의 주요 성과를 보여주는 대표적인 사건들입니다
            </p>
            <div className="grid gap-6">
              {lawyer.cases
                .filter((c: any) => representativeCases.includes(c.id))
                .map((caseItem: any) => (
                <div 
                  key={caseItem.id}
                  className={`bg-white rounded-xl p-8 shadow-md transition-all duration-300 relative ${!isEditMode ? 'hover:shadow-lg hover:-translate-y-1 cursor-pointer' : 'cursor-default'} ${isEditMode ? 'pb-20' : ''}`}
                  onClick={() => handleCaseClick(caseItem.id)}
                >
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md">
                    ⭐ 대표
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2 flex-wrap">
                    {caseItem.badges.map((badge: string, index: number) => (
                      <Badge key={index} type={badge} onClick={(e) => e?.stopPropagation?.()} />
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-2 mt-8 leading-tight">
                    {caseItem.title}
                  </h3>
                  <div className="text-gray-600 text-sm font-medium mb-4">
                    {caseItem.caseNumber}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {caseItem.summary}
                  </p>
                  <div className="flex justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-100">
                    <span className="font-medium">{caseItem.date}</span>
                  </div>
                  {isEditMode && (
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRepresentativeCase(caseItem.id, false);
                        }}
                        className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                      >
                        대표 사건 해제
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 그 외 사건 섹션 */}
        <section className="py-12 bg-gray-50 -mx-5 px-5">
          <h2 className="text-3xl font-semibold text-blue-800 mb-4 text-center">그 외 사건</h2>
          <p className="text-gray-600 text-center mb-8 italic">
            {lawyer.name}가 참여한 기타 사건들입니다
          </p>
          <div className="grid gap-6">
            {lawyer.cases
              .filter((c: any) => !representativeCases.includes(c.id))
              .map((caseItem: any) => (
              <div 
                key={caseItem.id}
                className={`bg-white rounded-xl p-8 shadow-md transition-all duration-300 relative ${!isEditMode ? 'hover:shadow-lg hover:-translate-y-1 cursor-pointer' : 'cursor-default'} ${isEditMode ? 'pb-20' : ''}`}
                onClick={() => handleCaseClick(caseItem.id)}
              >
                <div className="absolute top-4 right-4 flex gap-2 flex-wrap">
                  {caseItem.badges.map((badge: string, index: number) => (
                    <Badge key={index} type={badge} onClick={(e) => e?.stopPropagation?.()} />
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2 leading-tight">
                  {caseItem.title}
                </h3>
                <div className="text-gray-600 text-sm font-medium mb-4">
                  {caseItem.caseNumber}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {caseItem.summary}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <span className="font-medium">{caseItem.date}</span>
                </div>
                {isEditMode && (
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleRepresentativeCase(caseItem.id, true);
                      }}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                      disabled={representativeCases.length >= 3}
                    >
                      대표 사건으로 설정
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 편집 모드 토글 버튼 */}
      <button 
        onClick={toggleEditMode}
        className={`fixed top-1/2 right-8 transform -translate-y-1/2 w-15 h-15 rounded-full text-white font-bold text-xl shadow-lg transition-all duration-300 hover:scale-110 z-50 ${isEditMode ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-800 hover:bg-blue-700'}`}
        title={isEditMode ? '편집 완료' : '편집 모드'}
      >
        {isEditMode ? '❌' : '✏️'}
      </button>

      {/* 알림 */}
      {notification && (
        <div className={`fixed top-8 right-8 text-white px-6 py-4 rounded-lg shadow-lg z-50 max-w-md animate-slide-in ${getNotificationColor(notification.type)}`}>
          <div className="flex items-center gap-2">
            <span className="text-xl">{getNotificationIcon(notification.type)}</span>
            <span className="text-sm">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 text-white py-16 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 to-indigo-900/30"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-400/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-5 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-2xl">
                  ⚖️
                </div>
                <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">판례모아</h3>
              </div>
              <p className="text-blue-100 text-lg leading-relaxed mb-6">
                일반인을 위한 판례 기반 법률 정보 플랫폼<br />
                신혼집에서 시작된 작은 아이디어가 만든 서비스입니다.
              </p>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                <p className="text-blue-200 text-sm">
                  📧 <span className="font-semibold">contact@casemoa.co.kr</span>
                </p>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">빠른 링크</h3>
              <div className="space-y-3">
                <Link href="/" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🏠 홈</Link>
                <Link href="/search" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🔍 사건 검색</Link>
                <Link href="/review" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📝 재판 후기</Link>
                <Link href="/review/write" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">✍️ 후기 쓰기</Link>
              </div>
            </div>
            
            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">도움말</h3>
              <div className="space-y-3">
                <Link href="/about" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📖 서비스 소개</Link>
                <a href="mailto:contact@casemoa.co.kr" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">💬 문의하기</a>
                <Link href="#" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📋 이용약관</Link>
                <Link href="#" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🔒 개인정보처리방침</Link>
              </div>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-blue-200 text-sm">
                  &copy; 2024 판례모아. All rights reserved.
                </p>
                <p className="text-blue-300 text-xs mt-1">
                  Made with ❤️ for everyone who needs legal guidance
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
                  <span className="text-blue-200 text-sm font-medium">🌟 Better Legal Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.3s ease;
        }
      `}</style>
    </div>
  );
} 