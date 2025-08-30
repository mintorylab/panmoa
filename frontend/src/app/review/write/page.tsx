'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface ReviewData {
  // 1단계: 기본 정보
  caseType: 'self' | 'lawyer' | 'pre-litigation';
  hasJudgment: boolean;
  uploadedFile: File | null;
  title: string;
  category: string;
  summary: string;
  tags: string;
  
  // 2단계: 스토리
  background: string;
  process: string;
  result: string;
  
  // 3단계: 상세 정보
  amount: string;
  duration: string;
  difficulty: number;
  finalResult: 'win' | 'partial' | 'lose' | 'ongoing';
  timeline: Array<{date: string; event: string; type: string}>;
  
  // 4단계: 경험 공유
  tips: Array<{title: string; content: string}>;
  difficulties: Array<{title: string; solution: string}>;
  documents: Array<{name: string; importance: string; description: string}>;
  costs: {total: string; breakdown: Array<{item: string; amount: string}>};
}

export default function WriteReviewPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [reviewData, setReviewData] = useState<ReviewData>({
    caseType: 'self',
    hasJudgment: false,
    uploadedFile: null,
    title: '',
    category: '',
    summary: '',
    tags: '',
    background: '',
    process: '',
    result: '',
    amount: '',
    duration: '',
    difficulty: 1,
    finalResult: 'win',
    timeline: [],
    tips: [{title: '', content: ''}],
    difficulties: [{title: '', solution: ''}],
    documents: [{name: '', importance: 'high', description: ''}],
    costs: {total: '', breakdown: [{item: '', amount: ''}]}
  });
  
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');

  // 자동저장 기능
  useEffect(() => {
    const interval = setInterval(() => {
      setAutoSaveStatus('saving');
      localStorage.setItem('reviewDraft', JSON.stringify(reviewData));
      setTimeout(() => setAutoSaveStatus('saved'), 500);
    }, 30000);

    return () => clearInterval(interval);
  }, [reviewData]);

  // 드래프트 불러오기
  useEffect(() => {
    const saved = localStorage.getItem('reviewDraft');
    if (saved) {
      setReviewData(JSON.parse(saved));
    }
  }, []);

  // 데이터 업데이트 헬퍼
  const updateReviewData = (field: keyof ReviewData, value: any) => {
    setReviewData(prev => ({...prev, [field]: value}));
    setAutoSaveStatus('unsaved');
  };

  // 판결문 분석 후 자동 폼 채우기 (모의 데이터)
  const analyzeJudgment = (file: File) => {
    setTimeout(() => {
      setReviewData(prev => ({
        ...prev,
        title: '월세 보증금 반환 청구 승소 - 임대인 악의적 거부 인정',
        category: '임대차분쟁',
        summary: '임대인이 정당한 사유 없이 보증금 반환을 거부했으나, 법원이 임차인의 손을 들어주며 보증금 전액과 지연손해금을 인정한 사건',
        tags: '임대차분쟁, 보증금반환, 지연손해금, 악의적거부',
        // 판결문에서 추출된 추가 정보들 (판결문 있는 경우)
        amount: '300만원',
        duration: '3개월',
        difficulty: 3,
        finalResult: 'win',
        timeline: [
          { date: '문제 발생', event: '계약 만료 후 보증금 반환 요구', type: 'start' },
          { date: '2주 후', event: '집주인 연락 두절 및 핑계', type: 'problem' },
          { date: '3주 후', event: '내용증명 발송', type: 'action' },
          { date: '1개월 후', event: '소액심판 신청', type: 'legal' },
          { date: '3개월 후', event: '승소 판결 (보증금+지연손해금)', type: 'success' }
        ],
        tips: [
          { title: '증거가 생명입니다', content: '모든 대화를 녹음하고, 사진을 꼼꼼히 찍어두세요. 특히 입주 시와 퇴거 시 상태 비교가 중요해요.' },
          { title: '내용증명부터 시작하세요', content: '바로 소송하지 말고 내용증명부터 보내보세요. 의외로 이 단계에서 해결되는 경우가 많아요.' }
        ],
        costs: {
          total: '약 8만원',
          breakdown: [
            { item: '소액심판 신청비', amount: '5만원' },
            { item: '내용증명 발송비', amount: '5천원' },
            { item: '기타 비용', amount: '2만원' }
          ]
        }
      }));
    }, 1000);
  };

  // 판결문 없을 때 샘플 데이터 생성 (협상/조정 중심)
  const generateNoJudgmentSample = () => {
    setReviewData(prev => ({
      ...prev,
      title: '층간소음 문제 내용증명으로 깔끔하게 해결',
      category: '층간소음',
      summary: '윗집 층간소음이 심해 여러 번 요청했으나 무시당했고, 내용증명 발송 후 방음공사를 해서 문제가 완전히 해결됨',
      tags: '층간소음, 내용증명, 협상해결, 아파트분쟁',
      amount: '0원',
      duration: '2개월',
      difficulty: 2,
      finalResult: 'win',
      timeline: [
        { date: '문제 발생', event: '층간소음으로 수면 방해 시작', type: 'start' },
        { date: '1주 후', event: '직접 방문해서 조용히 해달라고 요청', type: 'action' },
        { date: '3주 후', event: '관리사무소에 신고', type: 'action' },
        { date: '1개월 후', event: '내용증명 발송 (손해배상 요구)', type: 'action' },
        { date: '2개월 후', event: '윗집에서 방음공사 시행, 문제 해결', type: 'success' },
        { 
          date: '해결 방식', 
          event: '📞 전화 협상, 🤝 대면 협상, 📮 내용증명, 🏛️ 법률구조공단', 
          type: 'resolution_methods' 
        }
      ],
      tips: [
        { title: '증거 수집이 핵심', content: '소음 발생 시간과 정도를 꼼꼼히 기록하고, 가능하면 녹음도 해두세요. 관리사무소 신고 기록도 중요해요.' },
        { title: '단계적으로 접근하기', content: '처음부터 강하게 나가지 말고 정중한 요청 → 관리사무소 → 내용증명 순으로 단계를 밟으세요.' }
      ],
      costs: {
        total: '약 1만원',
        breakdown: [
          { item: '내용증명 발송비', amount: '5천원' },
          { item: '등기료', amount: '3천원' },
          { item: '복사비 등', amount: '2천원' }
        ]
      }
    }));
  };

  const handleFileUpload = (file: File) => {
    updateReviewData('uploadedFile', file);
    analyzeJudgment(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  // 단계 네비게이션
  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  // 진행률 계산
  const getProgress = () => {
    return (currentStep / 5) * 100;
  };

  // 스텝 제목들
  const stepTitles = [
    '기본 정보',
    '상황 스토리', 
    '상세 정보',
    '경험 공유',
    '미리보기'
  ];

  // 현재 단계 유효성 검사
  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return reviewData.title && reviewData.category && reviewData.summary;
      case 2:
        return reviewData.background && reviewData.process && reviewData.result;
      case 3:
        return true; // 선택적 필드들
      case 4:
        return true; // 선택적 필드들
      default:
        return true;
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
                <li><Link href="/review/write" className="opacity-80 font-semibold">후기 쓰기</Link></li>
                <li><Link href="/about" className="hover:opacity-80 transition-opacity">서비스 소개</Link></li>
                <li><Link href="/login" className="hover:opacity-80 transition-opacity">로그인</Link></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-4xl mx-auto px-5">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-800">내 사건 경험담 쓰기</h1>
            <div className="flex items-center gap-3">
              <span className={`text-sm px-3 py-1 rounded-full ${
                autoSaveStatus === 'saved' ? 'bg-green-100 text-green-800' :
                autoSaveStatus === 'saving' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {autoSaveStatus === 'saved' && '✅ 저장됨'}
                {autoSaveStatus === 'saving' && '💾 저장중...'}
                {autoSaveStatus === 'unsaved' && '⚠️ 저장 안됨'}
              </span>
            </div>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center">
            {stepTitles.map((title, index) => (
              <div key={index} className="flex items-center">
                <button
                  onClick={() => goToStep(index + 1)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                    currentStep > index + 1 
                      ? 'bg-green-500 text-white' 
                      : currentStep === index + 1
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                  }`}
                >
                  {currentStep > index + 1 ? '✓' : index + 1}
                </button>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep === index + 1 ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {title}
                </span>
                {index < stepTitles.length - 1 && (
                  <div className={`flex-1 h-1 mx-4 rounded-full ${
                    currentStep > index + 1 ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${getProgress()}%` }}
            />
          </div>
          <div className="text-right text-sm text-gray-600 mt-1">
            {Math.round(getProgress())}% 완료
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-5 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          
          {/* Step 1: 기본 정보 */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">📝 기본 정보</h2>
                <p className="text-gray-600">어떤 방법으로 문제를 해결하셨나요? (약 2분)</p>
              </div>

              {/* Case Type Selection */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  해결 방법을 선택해주세요 <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => updateReviewData('caseType', 'self')}
                    className={`p-6 rounded-xl border-2 transition-all text-left ${
                      reviewData.caseType === 'self'
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">🟢</div>
                    <h3 className="font-semibold text-gray-800 mb-1">셀프로 해결</h3>
                    <p className="text-sm text-gray-600">변호사 없이 직접 해결한 경우</p>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => updateReviewData('caseType', 'lawyer')}
                    className={`p-6 rounded-xl border-2 transition-all text-left ${
                      reviewData.caseType === 'lawyer'
                        ? 'border-yellow-500 bg-yellow-50'
                        : 'border-gray-200 hover:border-yellow-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">🟡</div>
                    <h3 className="font-semibold text-gray-800 mb-1">변호사와 함께</h3>
                    <p className="text-sm text-gray-600">변호사의 도움을 받은 경우</p>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => updateReviewData('caseType', 'pre-litigation')}
                    className={`p-6 rounded-xl border-2 transition-all text-left ${
                      reviewData.caseType === 'pre-litigation'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">🔵</div>
                    <h3 className="font-semibold text-gray-800 mb-1">소송 전 해결</h3>
                    <p className="text-sm text-gray-600">협상, 조정 등으로 해결한 경우</p>
                  </button>
                </div>
              </div>

              {/* Judgment Document Upload */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  판결문이 있나요?
                </label>
                <div className="flex gap-4 mb-4">
                  <button
                    type="button"
                    onClick={() => updateReviewData('hasJudgment', true)}
                    className={`px-6 py-3 rounded-xl border-2 transition-all ${
                      reviewData.hasJudgment
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    📋 판결문 있음
                  </button>
                  <button
                    type="button"
                    onClick={() => updateReviewData('hasJudgment', false)}
                    className={`px-6 py-3 rounded-xl border-2 transition-all ${
                      !reviewData.hasJudgment
                        ? 'border-blue-500 bg-blue-50 text-blue-800'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    📄 판결문 없음
                  </button>
                </div>

                {/* Drag and Drop Area */}
                {reviewData.hasJudgment && (
                  <div className="mt-4">
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                        isDragOver 
                          ? 'border-blue-500 bg-blue-50' 
                          : reviewData.uploadedFile
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-300 bg-gray-50 hover:border-blue-400'
                      }`}
                    >
                      {reviewData.uploadedFile ? (
                        <div className="space-y-4">
                          <div className="text-4xl">✅</div>
                          <div>
                            <h3 className="text-lg font-semibold text-green-800 mb-2">
                              판결문 업로드 완료!
                            </h3>
                            <p className="text-sm text-green-600 mb-2">
                              파일명: {reviewData.uploadedFile.name}
                            </p>
                            <p className="text-sm text-blue-600">
                              🤖 AI가 판결문을 분석해서 아래 정보를 자동으로 채워드릴게요!
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              updateReviewData('uploadedFile', null);
                              updateReviewData('title', '');
                              updateReviewData('category', '');
                              updateReviewData('summary', '');
                              updateReviewData('tags', '');
                            }}
                            className="text-red-600 hover:text-red-800 text-sm font-medium"
                          >
                            다시 업로드하기
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="text-4xl">📁</div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                              판결문을 업로드해주세요
                            </h3>
                            <p className="text-sm text-gray-600 mb-4">
                              파일을 드래그해서 놓거나 클릭해서 선택하세요
                            </p>
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx,.hwp"
                              onChange={handleFileSelect}
                              className="hidden"
                              id="judgment-file"
                            />
                            <label
                              htmlFor="judgment-file"
                              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
                            >
                              파일 선택하기
                            </label>
                          </div>
                          <p className="text-xs text-gray-500">
                            지원 형식: PDF, DOC, DOCX, HWP (최대 10MB)
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                {/* 판결문 없을 때 샘플 데이터 버튼 */}
                {!reviewData.hasJudgment && (
                  <div className="mt-4 p-6 bg-green-50 rounded-xl border border-green-200 text-center">
                    <h3 className="text-lg font-semibold text-green-800 mb-2">
                      🎯 어떻게 작성하면 좋을까요?
                    </h3>
                    <p className="text-green-700 mb-4">
                      층간소음 해결 사례로 후기 작성을 체험해보세요
                    </p>
                    <button
                      type="button"
                      onClick={generateNoJudgmentSample}
                      className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      📝 샘플 데이터로 체험해보기
                    </button>
                    <p className="text-sm text-green-600 mt-3">
                      💡 샘플 데이터를 불러온 후 자유롭게 수정하실 수 있어요
                    </p>
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  제목을 입력해주세요 <span className="text-red-500">*</span>
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                <input
                  type="text"
                  value={reviewData.title}
                  onChange={(e) => updateReviewData('title', e.target.value)}
                  placeholder="예: 월세 보증금 셀프소송으로 3개월 만에 승소!"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-lg"
                />
                <p className="text-sm text-gray-500 mt-1">
                  💡 구체적이고 결과가 드러나는 제목이 좋아요
                </p>
              </div>

              {/* Category */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  분야를 선택해주세요 <span className="text-red-500">*</span>
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                <select 
                  value={reviewData.category}
                  onChange={(e) => updateReviewData('category', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-lg"
                >
                  <option value="">분야를 선택하세요</option>
                  <option value="임대차분쟁">임대차분쟁</option>
                  <option value="층간소음">층간소음</option>
                  <option value="부당해고">부당해고</option>
                  <option value="교통사고">교통사고</option>
                  <option value="의료사고">의료사고</option>
                  <option value="직장괴롭힘">직장괴롭힘</option>
                  <option value="건설분쟁">건설분쟁</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  간단한 요약 (1-2줄) <span className="text-red-500">*</span>
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                <textarea
                  rows={3}
                  value={reviewData.summary}
                  onChange={(e) => updateReviewData('summary', e.target.value)}
                  placeholder="어떤 문제였고 어떻게 해결했는지 간단히 요약해주세요"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                />
                <p className="text-sm text-gray-500 mt-1">
                  💡 다른 사람들이 쉽게 이해할 수 있도록 간단명료하게
                </p>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  태그 (쉼표로 구분)
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                <input
                  type="text"
                  value={reviewData.tags}
                  onChange={(e) => updateReviewData('tags', e.target.value)}
                  placeholder="예: 셀프소송, 임대차분쟁, 보증금반환"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                />
                <p className="text-sm text-gray-500 mt-1">
                  💡 다른 사람들이 검색할 만한 키워드들을 입력해주세요
                </p>
              </div>
            </div>
          )}

          {/* Step 2: 상황 스토리 */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">📖 상황 스토리</h2>
                <p className="text-gray-600">구체적인 상황과 해결 과정을 들려주세요 (약 5분)</p>
              </div>

              {/* Background */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  상황 배경 <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={5}
                  value={reviewData.background}
                  onChange={(e) => updateReviewData('background', e.target.value)}
                  placeholder="어떤 상황이었나요? 언제, 어디서, 누구와, 왜 문제가 생겼는지 구체적으로 설명해주세요."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                />
                <p className="text-sm text-gray-500 mt-1">
                  💡 독자가 상황을 쉽게 이해할 수 있도록 구체적으로 작성해주세요
                </p>
              </div>

              {/* Process */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  해결 과정 <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={8}
                  value={reviewData.process}
                  onChange={(e) => updateReviewData('process', e.target.value)}
                  placeholder="어떤 단계를 거쳐 해결했나요? 시간 순서대로 상세히 설명해주세요.

예시:
1단계: 증거 수집 (계약서, 사진, 녹음 등)
2단계: 내용증명 발송
3단계: 소송 준비 및 제기
4단계: 재판 진행..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                />
                <p className="text-sm text-gray-500 mt-1">
                  💡 단계별로 나누어 작성하면 읽기 쉬워요
                </p>
              </div>

              {/* Result */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  최종 결과 <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={reviewData.result}
                  onChange={(e) => updateReviewData('result', e.target.value)}
                  placeholder="최종적으로 어떤 결과가 나왔나요? 승소/패소 여부, 받은 금액, 소요 시간 등을 구체적으로 설명해주세요."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                />
                <p className="text-sm text-gray-500 mt-1">
                  💡 숫자로 표현할 수 있는 결과는 구체적으로 적어주세요
                </p>
              </div>
            </div>
          )}

          {/* Step 3: 상세 정보 */}
          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">📊 상세 정보</h2>
                <p className="text-gray-600">구체적인 수치와 결과를 입력해주세요 (약 3분)</p>
              </div>

              {/* 판결문이 있는 경우 */}
              {reviewData.hasJudgment && (
                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-4">
                    최종 결과는 어떻게 되었나요?
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button
                      type="button"
                      onClick={() => updateReviewData('finalResult', 'win')}
                      className={`p-4 rounded-xl border-2 transition-all text-center ${
                        reviewData.finalResult === 'win'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">✅</div>
                      <div className="font-semibold">승소</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateReviewData('finalResult', 'partial')}
                      className={`p-4 rounded-xl border-2 transition-all text-center ${
                        reviewData.finalResult === 'partial'
                          ? 'border-yellow-500 bg-yellow-50'
                          : 'border-gray-200 hover:border-yellow-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">🔶</div>
                      <div className="font-semibold">부분승소</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateReviewData('finalResult', 'lose')}
                      className={`p-4 rounded-xl border-2 transition-all text-center ${
                        reviewData.finalResult === 'lose'
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 hover:border-red-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">❌</div>
                      <div className="font-semibold">패소</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateReviewData('finalResult', 'ongoing')}
                      className={`p-4 rounded-xl border-2 transition-all text-center ${
                        reviewData.finalResult === 'ongoing'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">⏳</div>
                      <div className="font-semibold">진행중</div>
                    </button>
                  </div>
                </div>
              )}

              {/* 판결문이 없는 경우 */}
              {!reviewData.hasJudgment && (
                <>
                  {/* 해결 결과 */}
                  <div>
                    <label className="block text-lg font-semibold text-gray-800 mb-4">
                      문제가 해결되었나요?
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <button
                        type="button"
                        onClick={() => updateReviewData('finalResult', 'win')}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${
                          reviewData.finalResult === 'win'
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-green-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">🎯</div>
                        <div className="font-semibold">완전해결</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateReviewData('finalResult', 'partial')}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${
                          reviewData.finalResult === 'partial'
                            ? 'border-yellow-500 bg-yellow-50'
                            : 'border-gray-200 hover:border-yellow-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">⚖️</div>
                        <div className="font-semibold">부분해결</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateReviewData('finalResult', 'lose')}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${
                          reviewData.finalResult === 'lose'
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200 hover:border-red-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">😞</div>
                        <div className="font-semibold">미해결</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateReviewData('finalResult', 'ongoing')}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${
                          reviewData.finalResult === 'ongoing'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">⏳</div>
                        <div className="font-semibold">진행중</div>
                      </button>
                    </div>
                  </div>

                  {/* 해결 방식 */}
                  <div>
                    <label className="block text-lg font-semibold text-gray-800 mb-4">
                      어떤 방식으로 해결하셨나요? (선택)
                    </label>
                    <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                          { key: 'phone', label: '📞 전화 협상', desc: '전화로 대화해서 해결' },
                          { key: 'meeting', label: '🤝 대면 협상', desc: '직접 만나서 대화' },
                          { key: 'content-proof', label: '📮 내용증명', desc: '내용증명으로 압박' },
                          { key: 'lawyer-consult', label: '👨‍⚖️ 변호사 상담', desc: '법률 전문가 도움' },
                          { key: 'legal-aid', label: '🏛️ 법률구조공단', desc: '공적 법률 지원' },
                          { key: 'mediation', label: '🎯 조정위원회', desc: '분쟁조정 기관 이용' },
                          { key: 'consumer-center', label: '🛡️ 소비자센터', desc: '소비자 보호 기관' },
                          { key: 'labor-board', label: '⚡ 노동청', desc: '노동 관련 분쟁' },
                          { key: 'agreement', label: '📝 합의서 작성', desc: '서면 합의로 마무리' }
                        ].map((method) => (
                          <label key={method.key} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-blue-200 hover:border-blue-400 transition-all cursor-pointer">
                            <input
                              type="checkbox"
                              className="mt-1"
                              onChange={(e) => {
                                const currentMethods = reviewData.timeline.find(t => t.type === 'resolution_methods')?.event?.split(', ') || [];
                                let newMethods;
                                if (e.target.checked) {
                                  newMethods = [...currentMethods, method.label];
                                } else {
                                  newMethods = currentMethods.filter(m => m !== method.label);
                                }
                                
                                const newTimeline = reviewData.timeline.filter(t => t.type !== 'resolution_methods');
                                if (newMethods.length > 0) {
                                  newTimeline.push({
                                    date: '해결 방식',
                                    event: newMethods.join(', '),
                                    type: 'resolution_methods'
                                  });
                                }
                                updateReviewData('timeline', newTimeline);
                              }}
                              checked={reviewData.timeline.find(t => t.type === 'resolution_methods')?.event?.includes(method.label) || false}
                            />
                            <div className="flex-1">
                              <div className="font-medium text-blue-800">{method.label}</div>
                              <div className="text-sm text-blue-600">{method.desc}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                      <p className="text-sm text-blue-700 mt-4">
                        💡 여러 방식을 동시에 사용했다면 모두 선택해주세요
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* Amount and Duration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-3">
                    관련 금액 (선택)
                    {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                  </label>
                  <input
                    type="text"
                    value={reviewData.amount}
                    onChange={(e) => updateReviewData('amount', e.target.value)}
                    placeholder="예: 300만원, 5천만원"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    💡 분쟁 금액, 승소 금액 등
                  </p>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-3">
                    해결 기간 (선택)
                    {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                  </label>
                  <input
                    type="text"
                    value={reviewData.duration}
                    onChange={(e) => updateReviewData('duration', e.target.value)}
                    placeholder="예: 3개월, 1년 2개월"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    💡 문제 발생부터 해결까지
                  </p>
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  난이도는 어느 정도였나요? (선택)
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                <div className="flex items-center gap-4">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => updateReviewData('difficulty', level)}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${
                        reviewData.difficulty >= level
                          ? 'bg-orange-500 border-orange-500 text-white'
                          : 'bg-gray-100 border-gray-300 hover:border-orange-300'
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                  <span className="ml-4 text-gray-600">
                    {reviewData.difficulty === 1 && '매우 쉬움'}
                    {reviewData.difficulty === 2 && '쉬움'}
                    {reviewData.difficulty === 3 && '보통'}
                    {reviewData.difficulty === 4 && '어려움'}
                    {reviewData.difficulty === 5 && '매우 어려움'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  💡 일반인 기준으로 생각해주세요
                </p>
              </div>

              {/* Timeline */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  진행 타임라인 (선택)
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <div className="mb-4 text-sm text-blue-800">
                    💡 핵심 이벤트만 3-5개 정도 입력하세요. 정확한 날짜가 아니어도 괜찮아요!
                  </div>
                  
                  {reviewData.timeline.map((item, index) => (
                    <div key={index} className="mb-4 p-4 bg-white rounded-lg border border-blue-200">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={item.date}
                          onChange={(e) => {
                            const newTimeline = [...reviewData.timeline];
                            newTimeline[index] = { ...item, date: e.target.value };
                            updateReviewData('timeline', newTimeline);
                          }}
                          placeholder="언제 (예: 문제 발생, 2주 후)"
                          className="px-3 py-2 border border-blue-300 rounded-lg focus:border-blue-500 focus:outline-none"
                        />
                        <input
                          type="text"
                          value={item.event}
                          onChange={(e) => {
                            const newTimeline = [...reviewData.timeline];
                            newTimeline[index] = { ...item, event: e.target.value };
                            updateReviewData('timeline', newTimeline);
                          }}
                          placeholder="무슨 일이 있었나요?"
                          className="px-3 py-2 border border-blue-300 rounded-lg focus:border-blue-500 focus:outline-none"
                        />
                        <div className="flex gap-2">
                          <select
                            value={item.type}
                            onChange={(e) => {
                              const newTimeline = [...reviewData.timeline];
                              newTimeline[index] = { ...item, type: e.target.value };
                              updateReviewData('timeline', newTimeline);
                            }}
                            className="flex-1 px-3 py-2 border border-blue-300 rounded-lg focus:border-blue-500 focus:outline-none"
                          >
                            <option value="start">🏁 시작</option>
                            <option value="problem">⚠️ 문제</option>
                            <option value="action">📤 조치</option>
                            <option value="legal">⚖️ 법적절차</option>
                            <option value="court">🏛️ 재판</option>
                            <option value="success">🎉 해결</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => {
                              const newTimeline = reviewData.timeline.filter((_, i) => i !== index);
                              updateReviewData('timeline', newTimeline);
                            }}
                            className="text-red-500 px-2 hover:text-red-700"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
                    {/* 판결문이 있는 경우 템플릿 */}
                    {reviewData.hasJudgment && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            const templates = [
                              { date: '문제 발생', event: '', type: 'start' },
                              { date: '상대방에게 요구', event: '', type: 'action' },
                              { date: '법적 절차 시작', event: '', type: 'legal' },
                              { date: '해결 완료', event: '', type: 'success' }
                            ];
                            updateReviewData('timeline', templates);
                          }}
                          className="p-2 bg-blue-100 border border-blue-300 rounded-lg text-blue-700 hover:bg-blue-200 transition-all text-sm"
                        >
                          📋 기본 템플릿
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const templates = [
                              { date: '문제 발생', event: '', type: 'start' },
                              { date: '내용증명 발송', event: '', type: 'action' },
                              { date: '소송 제기', event: '', type: 'legal' },
                              { date: '1차 재판', event: '', type: 'court' },
                              { date: '판결', event: '', type: 'success' }
                            ];
                            updateReviewData('timeline', templates);
                          }}
                          className="p-2 bg-green-100 border border-green-300 rounded-lg text-green-700 hover:bg-green-200 transition-all text-sm"
                        >
                          ⚖️ 소송 템플릿
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const templates = [
                              { date: '문제 발생', event: '', type: 'start' },
                              { date: '협상 시도', event: '', type: 'action' },
                              { date: '조정 신청', event: '', type: 'legal' },
                              { date: '합의 성사', event: '', type: 'success' }
                            ];
                            updateReviewData('timeline', templates);
                          }}
                          className="p-2 bg-purple-100 border border-purple-300 rounded-lg text-purple-700 hover:bg-purple-200 transition-all text-sm"
                        >
                          🤝 협상 템플릿
                        </button>
                      </>
                    )}
                    
                    {/* 판결문이 없는 경우 템플릿 */}
                    {!reviewData.hasJudgment && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            const templates = [
                              { date: '문제 발생', event: '', type: 'start' },
                              { date: '전화로 요구', event: '', type: 'action' },
                              { date: '대화 시도', event: '', type: 'action' },
                              { date: '해결 완료', event: '', type: 'success' }
                            ];
                            updateReviewData('timeline', templates);
                          }}
                          className="p-2 bg-blue-100 border border-blue-300 rounded-lg text-blue-700 hover:bg-blue-200 transition-all text-sm"
                        >
                          📞 대화 템플릿
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const templates = [
                              { date: '문제 발생', event: '', type: 'start' },
                              { date: '내용증명 발송', event: '', type: 'action' },
                              { date: '상대방 반응', event: '', type: 'action' },
                              { date: '협상 성사', event: '', type: 'success' }
                            ];
                            updateReviewData('timeline', templates);
                          }}
                          className="p-2 bg-green-100 border border-green-300 rounded-lg text-green-700 hover:bg-green-200 transition-all text-sm"
                        >
                          📮 내용증명 템플릿
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const templates = [
                              { date: '문제 발생', event: '', type: 'start' },
                              { date: '전문가 상담', event: '', type: 'action' },
                              { date: '조정 신청', event: '', type: 'legal' },
                              { date: '조정 성립', event: '', type: 'success' }
                            ];
                            updateReviewData('timeline', templates);
                          }}
                          className="p-2 bg-purple-100 border border-purple-300 rounded-lg text-purple-700 hover:bg-purple-200 transition-all text-sm"
                        >
                          🏛️ 조정 템플릿
                        </button>
                      </>
                    )}
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      const newTimeline = [...reviewData.timeline, { date: '', event: '', type: 'start' }];
                      updateReviewData('timeline', newTimeline);
                    }}
                    className="w-full p-3 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 hover:bg-blue-100 transition-all"
                  >
                    + 이벤트 추가하기
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: 경험 공유 */}
          {currentStep === 4 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">💡 경험 공유</h2>
                <p className="text-gray-600">다른 사람들에게 도움이 될 팁을 공유해주세요 (약 5분)</p>
              </div>

              {/* Tips */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  핵심 팁 (선택)
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                {reviewData.tips.map((tip, index) => (
                  <div key={index} className="mb-4 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                    <input
                      type="text"
                      value={tip.title}
                      onChange={(e) => {
                        const newTips = [...reviewData.tips];
                        newTips[index] = { ...tip, title: e.target.value };
                        updateReviewData('tips', newTips);
                      }}
                      placeholder={`팁 ${index + 1} 제목 (예: 증거가 생명입니다)`}
                      className="w-full px-3 py-2 border border-yellow-300 rounded-lg focus:border-yellow-500 focus:outline-none mb-2"
                    />
                    <textarea
                      rows={2}
                      value={tip.content}
                      onChange={(e) => {
                        const newTips = [...reviewData.tips];
                        newTips[index] = { ...tip, content: e.target.value };
                        updateReviewData('tips', newTips);
                      }}
                      placeholder="구체적인 팁 내용을 작성해주세요"
                      className="w-full px-3 py-2 border border-yellow-300 rounded-lg focus:border-yellow-500 focus:outline-none resize-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newTips = reviewData.tips.filter((_, i) => i !== index);
                        updateReviewData('tips', newTips);
                      }}
                      className="text-red-500 text-sm mt-2 hover:text-red-700"
                    >
                      삭제
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    const newTips = [...reviewData.tips, { title: '', content: '' }];
                    updateReviewData('tips', newTips);
                  }}
                  className="w-full p-3 border-2 border-dashed border-yellow-300 rounded-xl text-yellow-600 hover:bg-yellow-50 transition-all"
                >
                  + 팁 추가하기
                </button>
              </div>

              {/* Difficulties */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  어려웠던 점과 해결책 (선택)
                </label>
                {reviewData.difficulties.map((difficulty, index) => (
                  <div key={index} className="mb-4 p-4 bg-red-50 rounded-xl border border-red-200">
                    <input
                      type="text"
                      value={difficulty.title}
                      onChange={(e) => {
                        const newDifficulties = [...reviewData.difficulties];
                        newDifficulties[index] = { ...difficulty, title: e.target.value };
                        updateReviewData('difficulties', newDifficulties);
                      }}
                      placeholder={`어려웠던 점 ${index + 1} (예: 법률 용어의 어려움)`}
                      className="w-full px-3 py-2 border border-red-300 rounded-lg focus:border-red-500 focus:outline-none mb-2"
                    />
                    <textarea
                      rows={2}
                      value={difficulty.solution}
                      onChange={(e) => {
                        const newDifficulties = [...reviewData.difficulties];
                        newDifficulties[index] = { ...difficulty, solution: e.target.value };
                        updateReviewData('difficulties', newDifficulties);
                      }}
                      placeholder="어떻게 해결하셨나요?"
                      className="w-full px-3 py-2 border border-red-300 rounded-lg focus:border-red-500 focus:outline-none resize-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newDifficulties = reviewData.difficulties.filter((_, i) => i !== index);
                        updateReviewData('difficulties', newDifficulties);
                      }}
                      className="text-red-500 text-sm mt-2 hover:text-red-700"
                    >
                      삭제
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    const newDifficulties = [...reviewData.difficulties, { title: '', solution: '' }];
                    updateReviewData('difficulties', newDifficulties);
                  }}
                  className="w-full p-3 border-2 border-dashed border-red-300 rounded-xl text-red-600 hover:bg-red-50 transition-all"
                >
                  + 어려웠던 점 추가하기
                </button>
              </div>

              {/* Costs */}
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  비용 내역 (선택)
                  {reviewData.uploadedFile && <span className="text-sm text-blue-600 ml-2">(AI 자동완성)</span>}
                </label>
                <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                  <input
                    type="text"
                    value={reviewData.costs.total}
                    onChange={(e) => updateReviewData('costs', { ...reviewData.costs, total: e.target.value })}
                    placeholder="총 비용 (예: 약 50만원)"
                    className="w-full px-3 py-2 border border-purple-300 rounded-lg focus:border-purple-500 focus:outline-none mb-4"
                  />
                  
                  {reviewData.costs.breakdown.map((cost, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={cost.item}
                        onChange={(e) => {
                          const newBreakdown = [...reviewData.costs.breakdown];
                          newBreakdown[index] = { ...cost, item: e.target.value };
                          updateReviewData('costs', { ...reviewData.costs, breakdown: newBreakdown });
                        }}
                        placeholder="항목 (예: 변호사 수임료)"
                        className="flex-1 px-3 py-2 border border-purple-300 rounded-lg focus:border-purple-500 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={cost.amount}
                        onChange={(e) => {
                          const newBreakdown = [...reviewData.costs.breakdown];
                          newBreakdown[index] = { ...cost, amount: e.target.value };
                          updateReviewData('costs', { ...reviewData.costs, breakdown: newBreakdown });
                        }}
                        placeholder="금액 (예: 30만원)"
                        className="w-32 px-3 py-2 border border-purple-300 rounded-lg focus:border-purple-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newBreakdown = reviewData.costs.breakdown.filter((_, i) => i !== index);
                          updateReviewData('costs', { ...reviewData.costs, breakdown: newBreakdown });
                        }}
                        className="text-red-500 px-2 hover:text-red-700"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => {
                      const newBreakdown = [...reviewData.costs.breakdown, { item: '', amount: '' }];
                      updateReviewData('costs', { ...reviewData.costs, breakdown: newBreakdown });
                    }}
                    className="w-full p-2 border-2 border-dashed border-purple-300 rounded-lg text-purple-600 hover:bg-purple-100 transition-all text-sm"
                  >
                    + 비용 항목 추가
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: 미리보기 */}
          {currentStep === 5 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">👀 미리보기</h2>
                <p className="text-gray-600">작성한 후기를 확인하고 발행해주세요</p>
              </div>

              {/* Preview Card */}
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 border-2 border-orange-200">
                <div className="text-center mb-6">
                  <div className="inline-block px-6 py-2 bg-green-500 text-white rounded-full font-bold mb-4">
                    {/* 판결문 있을 때 */}
                    {reviewData.hasJudgment && (
                      <>
                        {reviewData.finalResult === 'win' && '✅ 승소'}
                        {reviewData.finalResult === 'partial' && '🔶 부분승소'}
                        {reviewData.finalResult === 'lose' && '❌ 패소'}
                        {reviewData.finalResult === 'ongoing' && '⏳ 진행중'}
                      </>
                    )}
                    {/* 판결문 없을 때 */}
                    {!reviewData.hasJudgment && (
                      <>
                        {reviewData.finalResult === 'win' && '🎯 완전해결'}
                        {reviewData.finalResult === 'partial' && '⚖️ 부분해결'}
                        {reviewData.finalResult === 'lose' && '😞 미해결'}
                        {reviewData.finalResult === 'ongoing' && '⏳ 진행중'}
                      </>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-4">
                    {reviewData.title || '제목을 입력해주세요'}
                  </h1>
                  <div className="flex justify-center gap-4 text-sm text-gray-600 flex-wrap">
                    <span>분야: {reviewData.category || '미선택'}</span>
                    <span>{reviewData.hasJudgment ? '📋 판결문 있음' : '📄 판결문 없음'}</span>
                    {reviewData.amount && <span>금액: {reviewData.amount}</span>}
                    {reviewData.duration && <span>기간: {reviewData.duration}</span>}
                  </div>
                </div>

                <div className="space-y-6">
                  {reviewData.summary && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">📝 요약</h3>
                      <p className="text-gray-700 bg-white rounded-lg p-3">{reviewData.summary}</p>
                    </div>
                  )}

                  {reviewData.background && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">📖 상황 배경</h3>
                      <p className="text-gray-700 bg-white rounded-lg p-3 whitespace-pre-line">{reviewData.background}</p>
                    </div>
                  )}

                  {reviewData.process && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">⚙️ 해결 과정</h3>
                      <p className="text-gray-700 bg-white rounded-lg p-3 whitespace-pre-line">{reviewData.process}</p>
                    </div>
                  )}

                  {reviewData.result && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">🎯 최종 결과</h3>
                      <p className="text-gray-700 bg-white rounded-lg p-3 whitespace-pre-line">{reviewData.result}</p>
                    </div>
                  )}

                  {/* 해결 방식 (판결문 없는 경우) */}
                  {!reviewData.hasJudgment && reviewData.timeline.find(t => t.type === 'resolution_methods') && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">🔧 사용한 해결 방식</h3>
                      <div className="bg-white rounded-lg p-4">
                        <div className="flex flex-wrap gap-2">
                          {reviewData.timeline.find(t => t.type === 'resolution_methods')?.event?.split(', ').map((method, index) => (
                            <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                              {method}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {reviewData.timeline.length > 0 && reviewData.timeline.some(item => item.date || item.event) && reviewData.timeline.filter(item => item.type !== 'resolution_methods').length > 0 && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">📅 진행 타임라인</h3>
                      <div className="bg-white rounded-lg p-4">
                        <div className="space-y-4">
                          {reviewData.timeline.filter(item => (item.date || item.event) && item.type !== 'resolution_methods').map((item, index) => (
                            <div key={index} className="flex items-start gap-4">
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm relative">
                                {item.type === 'start' && '🏁'}
                                {item.type === 'problem' && '⚠️'}
                                {item.type === 'action' && '📤'}
                                {item.type === 'legal' && '⚖️'}
                                {item.type === 'court' && '🏛️'}
                                {item.type === 'success' && '🎉'}
                              </div>
                              <div className="flex-1">
                                <div className="text-sm text-gray-500">{item.date}</div>
                                <div className="font-medium text-gray-800">{item.event}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {reviewData.tips.some(tip => tip.title || tip.content) && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">💡 핵심 팁</h3>
                      {reviewData.tips.filter(tip => tip.title || tip.content).map((tip, index) => (
                        <div key={index} className="bg-white rounded-lg p-3 mb-2">
                          <h4 className="font-semibold text-yellow-800">{tip.title}</h4>
                          <p className="text-gray-700">{tip.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {reviewData.difficulties.some(difficulty => difficulty.title || difficulty.solution) && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">🤔 어려웠던 점과 해결책</h3>
                      {reviewData.difficulties.filter(difficulty => difficulty.title || difficulty.solution).map((difficulty, index) => (
                        <div key={index} className="bg-white rounded-lg p-3 mb-2">
                          <h4 className="font-semibold text-red-800">어려움: {difficulty.title}</h4>
                          <p className="text-gray-700"><strong>해결책:</strong> {difficulty.solution}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {(reviewData.costs.total || reviewData.costs.breakdown.some(cost => cost.item || cost.amount)) && (
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">💰 비용 내역</h3>
                      <div className="bg-white rounded-lg p-4">
                        {reviewData.costs.total && (
                          <div className="text-center mb-3">
                            <div className="text-lg font-bold text-purple-800">총 비용: {reviewData.costs.total}</div>
                          </div>
                        )}
                        {reviewData.costs.breakdown.filter(cost => cost.item || cost.amount).map((cost, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-purple-50 rounded mb-1">
                            <span>{cost.item}</span>
                            <span className="font-semibold text-purple-700">{cost.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-center mt-8 pt-6 border-t border-orange-200">
                  <button
                    type="button"
                    className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-12 py-4 rounded-full text-lg font-semibold hover:from-green-700 hover:to-blue-700 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                    onClick={() => {
                      alert('후기가 발행되었습니다! 🎉');
                      // 실제로는 API 호출로 데이터 저장
                    }}
                  >
                    ✨ 후기 발행하기
                  </button>
                </div>
              </div>

              {/* Edit buttons */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button
                  onClick={() => goToStep(1)}
                  className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 hover:bg-blue-100 transition-all"
                >
                  📝 기본정보 수정
                </button>
                <button
                  onClick={() => goToStep(2)}
                  className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 hover:bg-green-100 transition-all"
                >
                  📖 스토리 수정
                </button>
                <button
                  onClick={() => goToStep(3)}
                  className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-purple-700 hover:bg-purple-100 transition-all"
                >
                  📊 상세정보 수정
                </button>
                <button
                  onClick={() => goToStep(4)}
                  className="p-3 bg-orange-50 border border-orange-200 rounded-lg text-orange-700 hover:bg-orange-100 transition-all"
                >
                  💡 경험공유 수정
                </button>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center pt-8 border-t border-gray-200 mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                currentStep === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              ← 이전 단계
            </button>
            
            <div className="text-sm text-gray-500">
              {currentStep}/5 단계
            </div>
            
            <button
              onClick={nextStep}
              disabled={currentStep === 5 || !canProceed()}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                currentStep === 5 || !canProceed()
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              다음 단계 →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 