'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

interface SearchResult {
  id: string
  title: string
  summary?: string
  case_type: string
  has_judgment: boolean
  view_count: number
  like_count: number
  created_at: string
  author: {
    name: string
    user_type: string
  }
  tags: string[]
}

export default function SearchPage() {
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(true)
  const [totalCount, setTotalCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [error, setError] = useState<string | null>(null)
  const [aiAnalysis, setAiAnalysis] = useState<any>(null)
  
  const searchParams = useSearchParams()
  const supabase = createClient()
  
  const query = searchParams?.get('q') || ''
  const caseType = searchParams?.get('type') || 'ALL'
  const hasJudgment = searchParams?.get('judgment')
  const sortBy = searchParams?.get('sort') || 'relevance'
  const isAISearch = searchParams?.get('ai') === 'true'
  
  const ITEMS_PER_PAGE = 10

  useEffect(() => {
    if (isAISearch) {
      performAISearch()
    } else {
      performSearch()
    }
  }, [query, caseType, hasJudgment, sortBy, currentPage, isAISearch])

  const performSearch = async () => {
    setLoading(true)
    setError(null)

    try {
      let queryBuilder = supabase
        .from('reviews')
        .select(`
          id,
          title,
          summary,
          case_type,
          has_judgment,
          view_count,
          like_count,
          created_at,
          tags,
          author:users(name, user_type)
        `)
        .eq('status', 'PUBLISHED')

      // 키워드 검색 (제목과 요약에서 검색)
      if (query.trim()) {
        queryBuilder = queryBuilder.or(`title.ilike.%${query}%, summary.ilike.%${query}%`)
      }

      // 사건 유형 필터
      if (caseType !== 'ALL') {
        queryBuilder = queryBuilder.eq('case_type', caseType)
      }

      // 판결문 유무 필터
      if (hasJudgment !== null) {
        queryBuilder = queryBuilder.eq('has_judgment', hasJudgment === 'true')
      }

      // 정렬
      switch (sortBy) {
        case 'date':
          queryBuilder = queryBuilder.order('created_at', { ascending: false })
          break
        case 'popularity':
          queryBuilder = queryBuilder.order('like_count', { ascending: false })
          break
        default: // relevance
          queryBuilder = queryBuilder.order('view_count', { ascending: false })
      }

      // 페이지네이션
      const from = (currentPage - 1) * ITEMS_PER_PAGE
      const to = from + ITEMS_PER_PAGE - 1
      
      queryBuilder = queryBuilder.range(from, to)

      const { data, error, count } = await queryBuilder

      if (error) {
        throw error
      }

      setResults(data || [])
      setTotalCount(count || 0)
    } catch (err) {
      console.error('검색 오류:', err)
      setError('검색 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const performAISearch = async () => {
    setLoading(true)
    setError(null)
    setAiAnalysis(null)

    try {
      const response = await fetch('/api/ai-search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          caseType,
          hasJudgment
        })
      })

      if (!response.ok) {
        throw new Error('AI 검색 요청 실패')
      }

      const data = await response.json()
      
      if (data.error) {
        throw new Error(data.error)
      }

      setResults(data.results || [])
      setTotalCount(data.totalCount || 0)
      setAiAnalysis(data.aiAnalysis)
      
    } catch (err) {
      console.error('AI 검색 오류:', err)
      setError('AI 검색 중 오류가 발생했습니다. 일반 검색을 시도해보세요.')
    } finally {
      setLoading(false)
    }
  }

  const getCaseTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      'RENTAL': '임대차분쟁',
      'TRAFFIC': '교통사고',
      'WORKPLACE': '직장괴롭힘',
      'CONSUMER': '소비자분쟁',
      'NOISE': '층간소음',
      'EMPLOYMENT': '부당해고',
      'DIVORCE': '이혼',
      'MEDICAL': '의료사고',
      'CONTRACT': '계약분쟁',
      'CONSTRUCTION': '건설분쟁',
      'OTHER': '기타'
    }
    return types[type] || type
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR')
  }

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)

  if (!query) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">검색어를 입력해주세요</h1>
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              홈으로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 검색 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                "{query}" 검색 결과
              </h1>
              <p className="text-gray-600 mt-1">
                {loading ? '검색 중...' : `총 ${totalCount}개의 결과`}
                {isAISearch && (
                  <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                    AI 검색
                  </span>
                )}
              </p>
            </div>
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              새로운 검색
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* AI 분석 결과 */}
        {isAISearch && aiAnalysis && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6 mb-6">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white text-sm font-bold">AI</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">AI 분석 결과</h3>
            </div>
            
            {aiAnalysis.summary && (
              <div className="mb-4">
                <p className="text-gray-700 leading-relaxed">{aiAnalysis.summary}</p>
              </div>
            )}

            {aiAnalysis.intent && (
              <div className="mb-4">
                <span className="text-sm font-medium text-gray-600">검색 의도: </span>
                <span className="text-sm text-gray-800">{aiAnalysis.intent}</span>
              </div>
            )}

            {aiAnalysis.keywords && aiAnalysis.keywords.length > 0 && (
              <div className="mb-4">
                <span className="text-sm font-medium text-gray-600 block mb-2">추출된 키워드:</span>
                <div className="flex flex-wrap gap-2">
                  {aiAnalysis.keywords.map((keyword: string, index: number) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {aiAnalysis.recommendations && aiAnalysis.recommendations.length > 0 && (
              <div>
                <span className="text-sm font-medium text-gray-600 block mb-2">추천 검색어:</span>
                <div className="flex flex-wrap gap-2">
                  {aiAnalysis.recommendations.map((rec: string, index: number) => (
                    <Link
                      key={index}
                      href={`/search?q=${encodeURIComponent(rec)}&ai=true`}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full hover:bg-blue-200 transition-colors"
                    >
                      {rec}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              검색 결과가 없습니다
            </h2>
            <p className="text-gray-600 mb-6">
              다른 키워드로 검색해보시거나 검색 조건을 변경해보세요.
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <p>• 검색어의 철자를 확인해보세요</p>
              <p>• 더 일반적인 단어로 검색해보세요</p>
              <p>• 검색 필터를 조정해보세요</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* 검색 결과 목록 */}
            <div className="space-y-4">
              {results.map((result) => (
                <div key={result.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <Link href={`/review/${result.id}`}>
                          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-2">
                            {result.title}
                          </h3>
                        </Link>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                            {getCaseTypeLabel(result.case_type)}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            result.has_judgment 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {result.has_judgment ? '판결문 있음' : '경험담'}
                          </span>
                          <span>작성자: {result.author?.name}</span>
                          <span>{formatDate(result.created_at)}</span>
                        </div>

                        {result.summary && (
                          <p className="text-gray-700 mb-3 line-clamp-2">
                            {result.summary}
                          </p>
                        )}

                        {result.tags && result.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {result.tags.slice(0, 3).map((tag, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                              >
                                #{tag}
                              </span>
                            ))}
                            {result.tags.length > 3 && (
                              <span className="text-gray-400 text-xs">
                                +{result.tags.length - 3}개 더
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <span>조회 {result.view_count}</span>
                        <span>좋아요 {result.like_count}</span>
                      </div>
                      <Link
                        href={`/review/${result.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        자세히 보기 →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 페이지네이션 */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  이전
                </button>
                
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = Math.max(1, currentPage - 2) + i
                  if (pageNum > totalPages) return null
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-2 text-sm rounded-md ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}
                
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  다음
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}