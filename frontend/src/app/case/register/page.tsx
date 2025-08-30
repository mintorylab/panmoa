'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface CaseFormData {
  title: string
  case_number: string
  court: string
  judgment_date: string
  case_type: string
  category: string
  result: string
  overview: string
  quote: string
  points: string
  issues: string
  content: string
  commentary: string
  plaintiff: string
  defendant: string
  tags: string[]
  privacy: 'PUBLIC' | 'PRIVATE'
}

export default function CaseRegisterPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [aiGenerating, setAiGenerating] = useState(false)
  
  const [formData, setFormData] = useState<CaseFormData>({
    title: '',
    case_number: '',
    court: '',
    judgment_date: '',
    case_type: 'CIVIL',
    category: 'CIVIL',
    result: '',
    overview: '',
    quote: '',
    points: '',
    issues: '',
    content: '',
    commentary: '',
    plaintiff: '',
    defendant: '',
    tags: [],
    privacy: 'PUBLIC'
  })

  const router = useRouter()
  const supabase = createClient()

  const caseTypes = [
    { value: 'RENTAL', label: '임대차분쟁' },
    { value: 'TRAFFIC', label: '교통사고' },
    { value: 'WORKPLACE', label: '직장괴롭힘' },
    { value: 'CONSUMER', label: '소비자분쟁' },
    { value: 'NOISE', label: '층간소음' },
    { value: 'EMPLOYMENT', label: '부당해고' },
    { value: 'DIVORCE', label: '이혼' },
    { value: 'MEDICAL', label: '의료사고' },
    { value: 'CONTRACT', label: '계약분쟁' },
    { value: 'CONSTRUCTION', label: '건설분쟁' },
    { value: 'OTHER', label: '기타' }
  ]

  const categories = [
    { value: 'CIVIL', label: '민사' },
    { value: 'CRIMINAL', label: '형사' },
    { value: 'ADMINISTRATIVE', label: '행정' },
    { value: 'FAMILY', label: '가사' },
    { value: 'LABOR', label: '노동' }
  ]

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      router.push('/login')
      return
    }

    // 사용자 권한 확인
    const { data: userData } = await supabase
      .from('users')
      .select('user_type')
      .eq('id', user.id)
      .single()

    if (!userData || !['LAWYER', 'ADMIN'].includes(userData.user_type)) {
      setError('변호사 또는 관리자만 사건을 등록할 수 있습니다.')
      return
    }

    setUser(user)
    setLoading(false)
  }

  const handleInputChange = (field: keyof CaseFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      // 파일 크기 체크 (10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError('파일 크기는 10MB를 초과할 수 없습니다.')
        return
      }
      
      // 파일 형식 체크
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!allowedTypes.includes(selectedFile.type)) {
        setError('PDF, DOC, DOCX 파일만 업로드 가능합니다.')
        return
      }

      setFile(selectedFile)
      setError(null)
    }
  }

  const generateAIContent = async () => {
    if (!file) {
      setError('판결문 파일을 먼저 업로드해주세요.')
      return
    }

    setAiGenerating(true)
    setError(null)

    try {
      // 실제 구현에서는 파일을 업로드하고 AI 분석을 요청
      // 여기서는 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 3000))

      // 더미 AI 생성 콘텐츠
      const aiContent = {
        overview: '본 사건은 임대차 계약 종료 후 임대보증금 반환을 둘러싼 분쟁으로, 임차인이 임대인을 상대로 보증금 반환을 구한 사안입니다.',
        quote: '임대인은 임대차계약이 종료된 때에는 특별한 사정이 없는 한 임차인에게 보증금을 반환할 의무가 있다.',
        points: '1. 임대차계약의 종료 시점 확정\n2. 보증금 반환의무의 성립\n3. 지연손해금 산정 기준',
        issues: 'Q: 임대차계약 종료 후 보증금을 언제까지 반환해야 하나요?\nA: 특별한 약정이 없다면 계약 종료와 동시에 반환의무가 발생합니다.',
        content: '판결문의 주요 내용이 여기에 표시됩니다...'
      }

      setFormData(prev => ({
        ...prev,
        ...aiContent
      }))

    } catch (err) {
      setError('AI 분석 중 오류가 발생했습니다.')
    } finally {
      setAiGenerating(false)
    }
  }

  const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
      e.preventDefault()
      const newTag = e.currentTarget.value.trim()
      if (!formData.tags.includes(newTag)) {
        handleInputChange('tags', [...formData.tags, newTag])
      }
      e.currentTarget.value = ''
    }
  }

  const removeTag = (tagToRemove: string) => {
    handleInputChange('tags', formData.tags.filter(tag => tag !== tagToRemove))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      // 필수 필드 검증
      if (!formData.title || !formData.case_number || !formData.court || !formData.judgment_date) {
        setError('필수 항목을 모두 입력해주세요.')
        return
      }

      // 사건 등록
      const { data: caseData, error: caseError } = await supabase
        .from('cases')
        .insert({
          ...formData,
          author_id: user.id,
          judgment_date: new Date(formData.judgment_date).toISOString()
        })
        .select()
        .single()

      if (caseError) throw caseError

      // 파일 업로드 (있는 경우)
      if (file && caseData) {
        const fileName = `${caseData.id}_${Date.now()}_${file.name}`
        const { error: uploadError } = await supabase.storage
          .from('case-files')
          .upload(fileName, file)

        if (uploadError) {
          console.error('파일 업로드 오류:', uploadError)
        } else {
          // 원본 파일 정보 저장
          await supabase
            .from('original_files')
            .insert({
              case_id: caseData.id,
              file_name: fileName,
              original_name: file.name,
              file_path: fileName,
              file_size: file.size,
              mime_type: file.type
            })
        }
      }

      router.push(`/case/${caseData.id}`)
    } catch (err) {
      console.error('사건 등록 오류:', err)
      setError('사건 등록 중 오류가 발생했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    )
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">접근 권한이 없습니다</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            홈으로 돌아가기
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">사건 등록</h1>
          <p className="text-gray-600">판례 정보를 등록하여 다른 사용자들과 공유하세요.</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 파일 업로드 섹션 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">판결문 업로드</h2>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <div className="text-4xl mb-4">📄</div>
              <div className="mb-4">
                <label htmlFor="file-upload" className="cursor-pointer">
                  <span className="text-blue-600 font-medium hover:text-blue-500">
                    파일을 선택하거나
                  </span>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <span className="text-gray-600"> 드래그해서 업로드하세요</span>
              </div>
              <p className="text-sm text-gray-500">PDF, DOC, DOCX 파일 (최대 10MB)</p>
              
              {file && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium">{file.name}</p>
                  <p className="text-green-600 text-sm">
                    {(file.size / 1024 / 1024).toFixed(2)}MB
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={generateAIContent}
                disabled={!file || aiGenerating}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {aiGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block mr-2"></div>
                    AI 분석 중...
                  </>
                ) : (
                  '🤖 AI로 초안 생성'
                )}
              </button>
            </div>
          </div>

          {/* 기본 정보 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">기본 정보</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  사건명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="사건의 제목을 입력하세요"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  사건번호 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.case_number}
                  onChange={(e) => handleInputChange('case_number', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="예: 2023가합12345"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  법원 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.court}
                  onChange={(e) => handleInputChange('court', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="예: 서울중앙지방법원"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  판결일 <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.judgment_date}
                  onChange={(e) => handleInputChange('judgment_date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  사건 분야
                </label>
                <select
                  value={formData.case_type}
                  onChange={(e) => handleInputChange('case_type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  {caseTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  사건 카테고리
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  판결 결과
                </label>
                <input
                  type="text"
                  value={formData.result}
                  onChange={(e) => handleInputChange('result', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="예: 원고 승소, 피고 패소"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  공개 설정
                </label>
                <select
                  value={formData.privacy}
                  onChange={(e) => handleInputChange('privacy', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="PUBLIC">공개</option>
                  <option value="PRIVATE">비공개</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  원고
                </label>
                <input
                  type="text"
                  value={formData.plaintiff}
                  onChange={(e) => handleInputChange('plaintiff', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="원고명 (개인정보 보호를 위해 이니셜 사용 권장)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  피고
                </label>
                <input
                  type="text"
                  value={formData.defendant}
                  onChange={(e) => handleInputChange('defendant', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="피고명 (개인정보 보호를 위해 이니셜 사용 권장)"
                />
              </div>
            </div>
          </div>

          {/* AI 생성 콘텐츠 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">AI 생성 콘텐츠</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  사건 개요
                </label>
                <textarea
                  value={formData.overview}
                  onChange={(e) => handleInputChange('overview', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                  rows={4}
                  placeholder="사건의 전체적인 개요를 일반인이 이해하기 쉽게 설명해주세요"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  대표 인용문
                </label>
                <textarea
                  value={formData.quote}
                  onChange={(e) => handleInputChange('quote', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                  rows={2}
                  placeholder="판결문의 핵심적인 법리나 인용문을 입력하세요"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  특별한 포인트
                </label>
                <textarea
                  value={formData.points}
                  onChange={(e) => handleInputChange('points', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                  rows={4}
                  placeholder="이 사건에서 주목할 만한 법적 의의나 특별한 점들을 설명해주세요"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  주요 쟁점 (Q&A 형태)
                </label>
                <textarea
                  value={formData.issues}
                  onChange={(e) => handleInputChange('issues', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                  rows={6}
                  placeholder="Q: 이 사건의 핵심 쟁점은 무엇인가요?
A: 답변을 여기에 작성하세요.

Q: 추가 질문
A: 추가 답변"
                />
              </div>
            </div>
          </div>

          {/* 상세 내용 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">상세 내용</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  판례 주요 내용
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => handleInputChange('content', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                  rows={8}
                  placeholder="판결문의 주요 내용을 상세히 입력하세요"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  변호사 코멘트
                </label>
                <textarea
                  value={formData.commentary}
                  onChange={(e) => handleInputChange('commentary', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                  rows={6}
                  placeholder="실무 경험을 바탕으로 한 전문가 의견이나 조언을 입력하세요"
                />
              </div>
            </div>
          </div>

          {/* 태그 */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">태그</h2>
            
            <div>
              <input
                type="text"
                onKeyDown={handleTagInput}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="태그를 입력하고 Enter를 누르세요"
              />
              
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      #{tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 제출 버튼 */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block mr-2"></div>
                  등록 중...
                </>
              ) : (
                '사건 등록'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

