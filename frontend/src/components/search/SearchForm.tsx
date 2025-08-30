'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type CaseType = 'ALL' | 'RENTAL' | 'TRAFFIC' | 'WORKPLACE' | 'CONSUMER' | 'NOISE' | 
                'EMPLOYMENT' | 'DIVORCE' | 'MEDICAL' | 'CONTRACT' | 'CONSTRUCTION' | 'OTHER'

type SortBy = 'relevance' | 'date' | 'popularity'

interface SearchFilters {
  keyword: string
  caseType: CaseType
  hasJudgment: boolean | null
  sortBy: SortBy
}

export default function SearchForm() {
  const [filters, setFilters] = useState<SearchFilters>({
    keyword: '',
    caseType: 'ALL',
    hasJudgment: null,
    sortBy: 'relevance'
  })
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)
  const router = useRouter()

  const caseTypes = [
    { value: 'ALL', label: '전체' },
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    
    const searchParams = new URLSearchParams()
    
    if (filters.keyword) {
      searchParams.set('q', filters.keyword)
    }
    
    if (filters.caseType !== 'ALL') {
      searchParams.set('type', filters.caseType)
    }
    
    if (filters.hasJudgment !== null) {
      searchParams.set('judgment', filters.hasJudgment.toString())
    }
    
    if (filters.sortBy !== 'relevance') {
      searchParams.set('sort', filters.sortBy)
    }

    router.push(`/search?${searchParams.toString()}`)
  }

  const handleAISearch = () => {
    if (!filters.keyword.trim()) {
      alert('검색어를 입력해주세요.')
      return
    }
    
    const searchParams = new URLSearchParams()
    searchParams.set('q', filters.keyword)
    searchParams.set('ai', 'true')
    
    router.push(`/search?${searchParams.toString()}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <form onSubmit={handleSearch} className="space-y-6">
        {/* 메인 검색바 */}
        <div className="relative">
          <input
            type="text"
            value={filters.keyword}
            onChange={(e) => setFilters(prev => ({ ...prev, keyword: e.target.value }))}
            placeholder="사건 유형이나 상황을 입력하세요 (예: 전세 사기, 교통사고 합의)"
            className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-2">
            <button
              type="button"
              onClick={handleAISearch}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              AI 검색
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              검색
            </button>
          </div>
        </div>

        {/* 고급 검색 토글 */}
        <div className="text-center">
          <button
            type="button"
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            {isAdvancedOpen ? '간단 검색' : '상세 검색'} ▼
          </button>
        </div>

        {/* 고급 검색 필터 */}
        {isAdvancedOpen && (
          <div className="space-y-4 pt-4 border-t border-gray-200">
            {/* 사건 유형 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                사건 유형
              </label>
              <select
                value={filters.caseType}
                onChange={(e) => setFilters(prev => ({ ...prev, caseType: e.target.value as CaseType }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                {caseTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 판결문 유무 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                판결문 유무
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="hasJudgment"
                    checked={filters.hasJudgment === null}
                    onChange={() => setFilters(prev => ({ ...prev, hasJudgment: null }))}
                    className="mr-2"
                  />
                  전체
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="hasJudgment"
                    checked={filters.hasJudgment === true}
                    onChange={() => setFilters(prev => ({ ...prev, hasJudgment: true }))}
                    className="mr-2"
                  />
                  판결문 있음
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="hasJudgment"
                    checked={filters.hasJudgment === false}
                    onChange={() => setFilters(prev => ({ ...prev, hasJudgment: false }))}
                    className="mr-2"
                  />
                  경험담만
                </label>
              </div>
            </div>

            {/* 정렬 방식 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                정렬 방식
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as SortBy }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="relevance">관련도순</option>
                <option value="date">최신순</option>
                <option value="popularity">인기순</option>
              </select>
            </div>
          </div>
        )}
      </form>

      {/* 인기 검색어 */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">인기 검색어</h3>
        <div className="flex flex-wrap gap-2">
          {[
            '전세 사기', '교통사고 합의', '임금 체불', '층간소음', 
            '부당해고', '의료사고', '이혼 위자료', '계약 위반'
          ].map((keyword, index) => (
            <button
              key={keyword}
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, keyword }))}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
            >
              {index + 1}. {keyword}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
