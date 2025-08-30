'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// 사건 데이터베이스 (실제로는 API에서 가져올 데이터)
const caseDatabase: Record<string, any> = {
  '1': {
    id: '1',
    caseNumber: '대법원 2023도1234',
    title: 'CEO 5억 부동산 투자 - 법원 "무죄, 회사 손해 없었다"',
    judgment: '무죄',
    clientSide: '피고인(형사)',
    date: '2023년 12월 15일',
    views: 1247,
    overview: 'A회사의 대표이사 김00이 회사 자금 5억원을 개인 부동산 투자에 사용한 혐의로 횡령죄로 기소된 사건입니다. 검찰은 김00이 회사 자금을 무단으로 개인적 용도로 사용했다고 주장했으나, 변호인측은 이는 정당한 사업상 투자였으며 회사에 손해를 끼칠 의도가 없었다고 반박했습니다. 대법원은 횡령의 고의성과 회사에 대한 실질적 손해 발생 여부를 면밀히 검토한 결과 무죄 판결을 확정했습니다.',
    specialPoint: '이 판례는 단순한 회사 자금 사용과 횡령 사이의 명확한 경계선을 제시하여, 향후 기업 임원들의 자금 운용에 대한 법적 기준을 확립했습니다. 특히 "손해를 끼칠 고의"와 "실질적 손해 발생"이라는 두 가지 핵심 요건을 동시에 충족해야 횡령죄가 성립한다는 점을 명확히 했습니다.',
    keyQuote: '단순히 회사 자금을 사용했다는 사실만으로는 횡령죄가 성립하지 않으며, 회사에 손해를 끼칠 고의와 실질적 손해 발생이 입증되어야 한다.',
    issues: [
      {
        title: '횡령죄의 성립 요건',
        description: '단순한 자금 사용과 횡령 사이의 법적 경계선, 고의성과 손해 발생의 입증 필요성'
      },
      {
        title: '기업 임원의 자금 운용 권한',
        description: '대표이사의 정당한 사업 판단 범위와 개인적 유용 행위의 구분 기준'
      },
      {
        title: '회사 손해의 실질적 발생 여부',
        description: '부동산 투자로 인한 수익 발생과 회사에 대한 실질적 손해 부재의 법적 의미'
      },
      {
        title: '사전 승인 절차의 중요성',
        description: '이사회 승인 등 적절한 절차 이행이 법적 리스크 최소화에 미치는 영향'
      }
    ],
    expert: {
      name: '김법무 변호사',
      firm: '법무법인 정의',
      experience: '기업법무/형사법 전문 · 경력 15년',
      comment: `이번 판결은 임원의 횡령죄 성립 요건에 대한 중요한 법리를 확립했습니다. 
특히 대법원은 단순한 자금 사용이 아닌 '손해를 끼칠 고의'와 '실질적 손해 발생'이라는 
두 가지 핵심 요건을 명확히 제시했습니다.

김00 대표의 경우, 부동산 투자가 회사의 사업 영역과 연관성이 있었고, 
실제로 투자 수익이 발생하여 회사에 손해가 없었다는 점이 무죄 판결의 결정적 요인이었습니다. 
이는 향후 유사한 사건에서 중요한 판단 기준이 될 것으로 예상됩니다.

기업 임원들은 이번 판례를 통해 정당한 사업 목적의 자금 사용과 개인적 유용의 경계를 
명확히 이해할 수 있을 것입니다. 다만, 사전에 이사회 승인이나 적절한 절차를 거치는 것이 
법적 리스크를 최소화하는 방법임을 명심해야 합니다.

이 판례는 특히 스타트업이나 중소기업의 대표들에게도 중요한 시사점을 제공합니다. 
회사 자금으로 부동산이나 다른 투자를 고려할 때는 반드시 사업과의 연관성을 명확히 하고, 
투명한 의사결정 과정을 거쳐야 합니다.`
    },
    tags: ['횡령죄 성립요건', '고의성 판단', '회사 손해 발생', '임원의 책임범위', '정당한 사업목적', '기업법무', '형사법'],
    relatedCases: [
      {
        id: '2',
        title: '이사의 배임 거래, 회사 손해 인정',
        summary: '법인 이사가 회사의 이익에 반하는 거래를 체결한 사안에서 배임죄의 성립 요건과 손해 산정 방법에 대한 법리를 명확히 한 판례',
        similarity: '89%'
      },
      {
        id: '3',
        title: '은행원의 고객 예금 유용, 업무상 횡령 중형 선고',
        summary: '금융회사 직원이 고객 예금을 임의로 사용한 사건에서 업무상 횡령죄의 구성요건과 신뢰관계 파기에 따른 형량 가중 사유',
        similarity: '76%'
      },
      {
        id: '4',
        title: '공기업 임원의 특혜 계약, 배임 혐의 유죄',
        summary: '공기업 임원이 특정 업체에 특혜를 제공하여 회사에 손해를 끼친 사안에서 배임죄 성립 요건과 공익성 고려사항',
        similarity: '72%'
      }
    ],
    timeline: [
      {
        type: 'first',
        court: '서울중앙지방법원',
        caseNumber: '2023고합1234',
        date: '2023.06.15',
        result: 'guilty',
        title: '유죄 (징역 2년)',
        summary: '1심 법원은 회사 자금의 개인 명의 사용이라는 외형적 사실에 중점을 두어 업무상 횡령죄 성립을 인정하였다. 피고인의 변명을 받아들이지 않고 회사에 손해를 끼쳤다고 판단했다.',
        tags: ['형사재판', '유죄선고']
      },
      {
        type: 'second',
        court: '서울고등법원',
        caseNumber: '2023노5678',
        date: '2023.09.20',
        result: 'partial',
        title: '일부 인정 (징역 1년 6월)',
        summary: '2심 법원은 1심보다 다소 완화된 입장을 보였으나, 여전히 횡령죄 성립을 인정했다. 다만 처벌 수준을 낮추고 실제 손해액을 고려하여 형량을 감경했다.',
        tags: ['항소심', '형량감경']
      },
      {
        type: 'supreme',
        court: '대법원',
        caseNumber: '2023도1234',
        date: '2023.12.15',
        result: 'innocent',
        title: '무죄 (파기환송)',
        summary: '대법원은 횡령죄 성립 요건에 대한 새로운 기준을 제시하며 원심을 파기했다. 단순한 자금 사용과 횡령의 구별, 실질적 손해 발생 여부의 중요성을 강조했다.',
        tags: ['상고심', '파기환송', '현재 사건'],
        current: true
      },
      {
        type: 'civil',
        court: '서울중앙지방법원',
        caseNumber: '2023가합987654',
        date: '2023.08.30',
        result: 'dismiss',
        title: '원고 패소',
        summary: '회사 측이 피고인을 상대로 제기한 손해배상청구소송에서 법원은 실제 손해가 발생하지 않았다며 원고 패소 판결을 선고했다. 이는 형사재판의 대법원 판결과 일치하는 결과였다.',
        tags: ['민사소송', '손해배상', '병행진행'],
        parallel: true
      }
    ],
    professionals: [
      {
        id: 'kim-lawyer-001',
        name: '김법무 변호사',
        firm: '법무법인 정의',
        role: '해설 제공 · 법정대리인',
        avatar: '김'
      },
      {
        id: 'park-lawyer-003',
        name: '박법률 변호사',
        firm: '법무법인 정의',
        role: '법정대리인',
        avatar: '박'
      },
      {
        id: 'justice-law-001',
        name: '법무법인 정의',
        firm: '기업법무 · 형사법 전문',
        role: '담당 로펌',
        avatar: '⚖️'
      }
    ]
  },
  '2': {
    id: '2',
    caseNumber: '대법원 2023도1234',
    title: 'CEO 5억 부동산 투자 무죄 판결',
    judgment: '무죄',
    clientSide: '피고인(형사)',
    date: '2023년 12월 15일',
    views: 12890,
    overview: 'A회사의 대표이사가 회사 자금 5억원을 부동산 투자에 사용한 혐의로 횡령죄로 기소된 사건에서 대법원이 무죄를 선고한 판례입니다. 이 사건은 단순한 회사 자금 사용과 횡령의 경계를 명확히 제시한 중요한 판례로 평가됩니다.',
    specialPoint: '회사 자금의 개인적 사용과 정당한 사업 목적 사용의 구분 기준을 명확히 제시한 판례입니다.',
    keyQuote: '단순한 자금 사용만으로는 횡령죄가 성립하지 않으며, 회사에 손해를 끼칠 고의와 실질적 손해 발생이 입증되어야 한다.',
    issues: [
      {
        title: '횡령죄의 성립 요건',
        description: '고의성과 손해 발생의 입증 필요성'
      },
      {
        title: '기업 임원의 자금 운용 권한',
        description: '정당한 사업 판단 범위와 개인적 유용의 구분'
      }
    ],
    expert: {
      name: '김법무 변호사',
      firm: '법무법인 정의',
      experience: '기업법무 전문 · 경력 15년',
      comment: '이번 판결은 임원의 횡령죄 성립 요건에 대한 중요한 법리를 확립했습니다. 특히 단순한 자금 사용과 횡령의 경계를 명확히 했다는 점에서 의의가 큽니다.'
    },
    tags: ['횡령죄', '기업법무', '임원책임', '대법원판례'],
    relatedCases: [
      { id: '1', title: '관련 횡령 사건', summary: '유사한 횡령 사건 판례', similarity: '89%' }
    ],
    timeline: [
      {
        type: 'supreme',
        court: '대법원',
        caseNumber: '2023도1234',
        date: '2023.12.15',
        result: 'innocent',
        title: '무죄',
        summary: '대법원이 최종 무죄를 선고했습니다.',
        tags: ['대법원', '무죄'],
        current: true
      }
    ],
    professionals: [
      {
        id: 'kim-lawyer-001',
        name: '김법무 변호사',
        firm: '법무법인 정의',
        role: '법정대리인',
        avatar: '김'
      }
    ]
  },
  '4': {
    id: '4',
    caseNumber: '서울고법 2023나12345',
    title: '의료진 과실 인정, 병원 배상 판결',
    judgment: '배상 책임',
    clientSide: '원고(환자)',
    date: '2023년 11월 20일',
    views: 8765,
    overview: '수술 중 의료진의 과실로 인한 환자 피해 사건에서 병원 측의 배상 책임을 인정한 판례입니다. 의료사고에서의 과실 판단 기준과 배상 범위를 명확히 제시했습니다.',
    specialPoint: '의료진의 주의의무 위반과 인과관계 입증에 대한 새로운 기준을 제시한 판례입니다.',
    keyQuote: '의료진은 환자의 생명과 건강에 대한 최고도의 주의의무를 부담하며, 이를 위반한 경우 배상책임을 져야 한다.',
    issues: [
      {
        title: '의료진의 주의의무',
        description: '수술 과정에서 요구되는 주의의무 수준과 범위'
      },
      {
        title: '인과관계 입증',
        description: '의료행위와 손해 발생 간의 인과관계 입증 방법'
      }
    ],
    expert: {
      name: '박의료 변호사',
      firm: '법무법인 의료',
      experience: '의료분쟁 전문 · 경력 12년',
      comment: '이 판례는 의료분쟁에서 과실 판단의 새로운 기준을 제시했습니다. 의료진의 주의의무가 더욱 강화되는 계기가 될 것으로 보입니다.'
    },
    tags: ['의료사고', '배상책임', '과실', '의료분쟁'],
    relatedCases: [
      { id: '1', title: '관련 의료사고', summary: '유사한 의료사고 판례', similarity: '76%' }
    ],
    timeline: [
      {
        type: 'second',
        court: '서울고등법원',
        caseNumber: '2023나12345',
        date: '2023.11.20',
        result: 'guilty',
        title: '배상 책임 인정',
        summary: '고등법원이 병원 측의 배상 책임을 인정했습니다.',
        tags: ['고등법원', '배상책임'],
        current: true
      }
    ],
    professionals: [
      {
        id: 'park-lawyer-002',
        name: '박의료 변호사',
        firm: '법무법인 의료',
        role: '법정대리인',
        avatar: '박'
      }
    ]
  },
  '6': {
    id: '6',
    caseNumber: '서울중앙지법 2023가합56789',
    title: '건설공사 하자 분쟁, 시공사 책임 인정',
    judgment: '시공사 책임',
    clientSide: '원고(발주자)',
    date: '2023년 10월 30일',
    views: 6543,
    overview: '아파트 건설공사의 하자로 인한 보수공사비를 시공사가 부담해야 한다는 판결이 나온 사건입니다. 건설분쟁에서의 하자 판단 기준과 책임 범위를 명확히 했습니다.',
    specialPoint: '건설공사의 하자 판단에서 완공 후 발견되는 결함에 대한 시공사의 책임 범위를 구체화한 판례입니다.',
    keyQuote: '시공사는 완공 후에도 설계도서와 계약 내용에 따른 하자에 대해 보수책임을 부담한다.',
    issues: [
      {
        title: '하자의 범위와 판단 기준',
        description: '건설공사에서 하자로 인정되는 결함의 범위와 판단 기준'
      },
      {
        title: '시공사의 보수 책임',
        description: '완공 후 발견된 하자에 대한 시공사의 보수 의무 범위'
      }
    ],
    expert: {
      name: '이건설 변호사',
      firm: '법무법인 건설',
      experience: '건설분쟁 전문 · 경력 18년',
      comment: '이 판례는 건설분쟁에서 하자 판단의 객관적 기준을 제시했습니다. 시공사의 책임 범위가 더욱 명확해질 것으로 예상됩니다.'
    },
    tags: ['건설분쟁', '하자보수', '시공사책임', '건설공사'],
    relatedCases: [
      { id: '1', title: '관련 건설분쟁', summary: '유사한 건설분쟁 판례', similarity: '68%' }
    ],
    timeline: [
      {
        type: 'first',
        court: '서울중앙지방법원',
        caseNumber: '2023가합56789',
        date: '2023.10.30',
        result: 'guilty',
        title: '시공사 책임 인정',
        summary: '지방법원이 시공사의 하자보수 책임을 인정했습니다.',
        tags: ['지방법원', '하자보수'],
        current: true
      }
    ],
    professionals: [
      {
        id: 'lee-lawyer-003',
        name: '이건설 변호사',
        firm: '법무법인 건설',
        role: '법정대리인',
        avatar: '이'
      }
    ]
  }
};

export default function CaseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const caseId = params.id as string;
  
  const [showExpertCommentary, setShowExpertCommentary] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [isLawyerMode, setIsLawyerMode] = useState(false);
  const [viralPublic, setViralPublic] = useState(true);

  const caseData = caseDatabase[caseId];

  useEffect(() => {
    // 변호사 모드 확인
    const userRole = localStorage.getItem('userRole');
    setIsLawyerMode(userRole === 'lawyer');
  }, []);

  if (!caseData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-gray-600 mb-6">사건을 찾을 수 없습니다.</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const toggleSettings = () => {
    setShowSettings(!showSettings);
  };

  const getJudgmentBadgeColor = (judgment: string) => {
    switch (judgment) {
      case '무죄':
        return 'bg-gradient-to-r from-green-600 to-green-500 text-white';
      case '유죄':
        return 'bg-gradient-to-r from-red-600 to-red-500 text-white';
      default:
        return 'bg-gradient-to-r from-blue-600 to-blue-500 text-white';
    }
  };

  const getTimelineMarkerColor = (type: string) => {
    switch (type) {
      case 'first':
        return 'bg-gradient-to-br from-gray-600 to-gray-700';
      case 'second':
        return 'bg-gradient-to-br from-purple-600 to-purple-800';
      case 'supreme':
        return 'bg-gradient-to-br from-red-600 to-red-800 border-4 border-yellow-400';
      case 'civil':
        return 'bg-gradient-to-br from-green-600 to-green-800';
      default:
        return 'bg-gray-500';
    }
  };

  const getResultBadgeColor = (result: string) => {
    switch (result) {
      case 'innocent':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'guilty':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'dismiss':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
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
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 my-8">
          <button
            onClick={() => router.back()}
            className="bg-gray-600 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-700 transition-all hover:-translate-y-1 flex items-center gap-2"
          >
            ← 뒤로 가기
          </button>
          <Link
            href={`/case/${caseId}/viral`}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-3 rounded-full font-medium hover:from-yellow-600 hover:to-yellow-700 transition-all hover:-translate-y-1 flex items-center gap-2 shadow-lg"
          >
            🎯 핵심만 보기
          </Link>
          {isLawyerMode && (
            <button
              onClick={toggleSettings}
              className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-6 py-3 rounded-full font-medium hover:from-gray-700 hover:to-gray-800 transition-all hover:-translate-y-1 flex items-center gap-2"
            >
              ⚙️ 설정
            </button>
          )}
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
            <div className="bg-white w-96 h-full shadow-2xl overflow-y-auto">
              <div className="bg-blue-800 text-white p-6 flex justify-between items-center">
                <h3 className="text-xl font-bold">변호사 설정</h3>
                <button
                  onClick={toggleSettings}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-full w-8 h-8 flex items-center justify-center"
                >
                  ×
                </button>
              </div>
              <div className="p-6">
                <div className="mb-8 pb-8 border-b">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-blue-600 mb-2">
                      <span>📤</span>
                      <span className="font-semibold">핵심 보기 공개 설정</span>
                    </div>
                    <small className="text-gray-600 block mb-4">
                      민감한 사건의 경우 간편 보기 페이지를 비공개로 설정할 수 있습니다
                    </small>
                  </div>
                  <div className="flex items-center gap-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={viralPublic}
                        onChange={(e) => setViralPublic(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                    <span className="font-semibold text-blue-800">
                      {viralPublic ? '공개' : '비공개'}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-blue-600 mb-2">
                      <span>🛡️</span>
                      <span className="font-semibold">개인정보 보호 수준</span>
                    </div>
                    <small className="text-gray-600 block mb-4">
                      핵심 보기 페이지에서 표시할 정보 수준을 선택하세요
                    </small>
                  </div>
                  <select className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none">
                    <option value="basic">기본 (판결 결과만)</option>
                    <option value="detailed">상세 (쟁점 포함)</option>
                    <option value="full">전체 (해설 포함)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          {/* Case Header */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 px-8 py-12 text-center border-b-4 border-gray-200">
            <div className="flex flex-col items-center gap-4 mb-6">
              <div className={`inline-block px-8 py-3 rounded-full text-lg font-bold uppercase tracking-wider shadow-lg ${getJudgmentBadgeColor(caseData.judgment)}`}>
                ✓ {caseData.judgment}
              </div>
              <div className="flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold border border-blue-200">
                <span>⚖️</span>
                <span>법정대리인: {caseData.clientSide}</span>
              </div>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
              {caseData.title}
            </h1>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="text-gray-600">
                <strong>사건번호:</strong> {caseData.caseNumber}
              </div>
              <div className="text-gray-600">
                <strong>판결일:</strong> {caseData.date}
              </div>
              <div className="text-gray-600">
                <strong>조회수:</strong> {caseData.views.toLocaleString()}회
              </div>
            </div>
          </div>

          {/* Case Overview */}
          <div className="p-8 bg-blue-50 border-l-4 border-blue-600">
            <h2 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
              📋 사건 개요
            </h2>
            <p className="text-lg leading-relaxed text-gray-700">
              {caseData.overview}
            </p>
          </div>

          {/* Special Point */}
          <div className="mx-8 my-8 p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl border border-yellow-400">
            <h3 className="text-lg font-bold text-yellow-800 mb-2 flex items-center gap-2">
              💡 이 사건의 특별한 포인트
            </h3>
            <p className="text-yellow-900 font-medium leading-relaxed">
              {caseData.specialPoint}
            </p>
          </div>

          {/* Key Quote */}
          <div className="mx-8 my-8 p-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl border-l-6 border-blue-600 relative">
            <div className="absolute top-4 left-6 text-6xl text-blue-300 font-serif leading-none">"</div>
            <div className="text-xl text-blue-900 font-semibold leading-relaxed italic ml-12">
              {caseData.keyQuote}
            </div>
          </div>

          {/* Main Issues */}
          <div className="p-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2">
              ⚖️ 주요 쟁점
            </h2>
            <ul className="space-y-6">
              {caseData.issues.map((issue: any, index: number) => (
                <li key={index} className="border-b border-gray-200 pb-4 last:border-b-0 relative pl-8">
                  <div className="absolute left-0 top-4 text-xl">⚖️</div>
                  <div className="font-semibold text-gray-800 text-lg mb-2">
                    {issue.title}
                  </div>
                  <div className="text-gray-600 leading-relaxed">
                    {issue.description}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Expert Commentary */}
          {showExpertCommentary && caseData.expert && (
            <div className="p-8 bg-gray-50 border-t-4 border-gray-200">
              <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2">
                👨‍💼 변호사 코멘트
              </h2>
              <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-200">
                  <div className="w-15 h-15 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {caseData.expert.name[0]}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-blue-800 mb-1">
                      {caseData.expert.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {caseData.expert.firm} · {caseData.expert.experience}
                    </p>
                  </div>
                </div>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {caseData.expert.comment}
                </div>
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="p-8 border-t border-gray-200">
            <h2 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
              🏷️ 관련 태그
            </h2>
            <div className="flex flex-wrap gap-3">
              {caseData.tags.map((tag: string, index: number) => (
                <Link
                  key={index}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-900 px-4 py-2 rounded-full text-sm font-medium hover:from-blue-900 hover:to-purple-900 hover:text-white transition-all transform hover:-translate-y-1 border-2 border-transparent hover:border-blue-300"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Related Timeline */}
          <div className="p-8 bg-gray-50 border-t-4 border-gray-200">
            <h2 className="text-2xl font-bold text-blue-800 mb-8 flex items-center gap-2">
              🔗 연관 사건 타임라인
            </h2>
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-blue-800 rounded"></div>
              
              <div className="space-y-12">
                {caseData.timeline.map((item: any, index: number) => (
                  <div key={index} className={`relative flex items-start gap-8 ${item.current ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6 border-2 border-yellow-400' : ''} ${item.parallel ? 'opacity-90' : ''}`}>
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-sm relative z-10 shadow-lg ${getTimelineMarkerColor(item.type)}`}>
                      {item.type === 'first' && '1심'}
                      {item.type === 'second' && '2심'}
                      {item.type === 'supreme' && '대법원'}
                      {item.type === 'civil' && '민사'}
                    </div>
                    
                    <div className="flex-1 bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-1">
                      <div className="flex justify-between items-start mb-4 flex-wrap gap-4">
                        <h3 className="text-lg font-semibold text-blue-800 flex-1">
                          {item.court} {item.caseNumber}
                        </h3>
                        <span className="bg-gray-100 text-gray-600 text-sm font-medium px-3 py-1 rounded-full">
                          {item.date}
                        </span>
                      </div>
                      
                      <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 border ${getResultBadgeColor(item.result)}`}>
                        {item.title}
                      </div>
                      
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {item.summary}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag: string, tagIndex: number) => (
                          <span
                            key={tagIndex}
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              tag === '현재 사건' 
                                ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white' 
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {item.current && (
                        <div className="absolute top-2 right-4 bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-semibold">
                          현재 보고 있는 사건
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Related Cases */}
          <div className="p-8 bg-gray-50 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2">
              🔗 관련 사건 추천
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseData.relatedCases.map((relatedCase: any, index: number) => (
                <Link
                  key={index}
                  href={`/case/${relatedCase.id}`}
                  className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-2 cursor-pointer"
                >
                  <h3 className="text-lg font-semibold text-blue-800 mb-3 leading-tight">
                    {relatedCase.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {relatedCase.summary}
                  </p>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium inline-block">
                    유사도 {relatedCase.similarity}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Legal Professionals */}
          <div className="p-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 flex items-center gap-2">
              👨‍💼 이 사건 관련 법률 전문가
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseData.professionals.map((professional: any, index: number) => (
                <Link
                  key={index}
                  href={professional.id.includes('law-') ? `/lawfirm/${professional.id}` : `/lawyer/${professional.id}`}
                  className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-2 text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {professional.avatar}
                  </div>
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">
                    {professional.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {professional.firm}
                  </p>
                  <div className="bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                    {professional.role}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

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
    </div>
  );
} 