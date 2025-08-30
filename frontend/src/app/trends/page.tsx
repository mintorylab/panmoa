'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

interface TrendData {
  popularCases: Array<{
    id: string
    title: string
    case_type: string
    view_count: number
    like_count: number
    created_at: string
  }>
  popularQuestions: Array<{
    id: string
    title: string
    category: string
    view_count: number
    answer_count: number
    created_at: string
  }>
  categoryStats: Array<{
    category: string
    count: number
    growth: number
  }>
  recentActivity: Array<{
    type: 'case' | 'question' | 'answer'
    title: string
    id: string
    created_at: string
  }>
}

export default function TrendsPage() {
  const [trendData, setTrendData] = useState<TrendData>({
    popularCases: [],
    popularQuestions: [],
    categoryStats: [],
    recentActivity: []
  })
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('week') // week, month, all
  
  const supabase = createClient()

  useEffect(() => {
    fetchTrendData()
  }, [timeRange])

  const fetchTrendData = async () => {
    setLoading(true)
    try {
      // 날짜 범위 계산
      const now = new Date()
      let dateFilter = ''
      
      if (timeRange === 'week') {
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        dateFilter = weekAgo.toISOString()
      } else if (timeRange === 'month') {
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        dateFilter = monthAgo.toISOString()
      }

      // 인기 사건 가져오기
      let casesQuery = supabase
        .from('reviews')
        .select('id, title, case_type, view_count, like_count, created_at')
        .eq('status', 'PUBLISHED')
        .order('view_count', { ascending: false })
        .limit(10)

      if (dateFilter) {
        casesQuery = casesQuery.gte('created_at', dateFilter)
      }

      const { data: popularCases } = await casesQuery

      // 인기 질문 가져오기
      let questionsQuery = supabase
        .from('questions')
        .select('id, title, category, view_count, answer_count, created_at')
        .order('view_count', { ascending: false })
        .limit(10)

      if (dateFilter) {
        questionsQuery = questionsQuery.gte('created_at', dateFilter)
      }

      const { data: popularQuestions } = await questionsQuery

      // 카테고리별 통계
      const { data: caseStats } = await supabase
        .from('reviews')
        .select('case_type')
        .eq('status', 'PUBLISHED')

      const { data: questionStats } = await supabase
        .from('questions')
        .select('category')

      // 카테고리 통계 계산
      const categoryStats = calculateCategoryStats(caseStats, questionStats)

      // 최근 활동
      const recentActivity = await fetchRecentActivity()

      setTrendData({
        popularCases: popularCases || [],
        popularQuestions: popularQuestions || [],
        categoryStats,
        recentActivity
      })

    } catch (error) {
      console.error('트렌드 데이터 로딩 오류:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateCategoryStats = (caseStats: any[], questionStats: any[]) => {
    const categories = ['RENTAL', 'TRAFFIC', 'LABOR', 'FAMILY', 'CIVIL', 'CRIMINAL', 'OTHER']
    
    return categories.map(category => {
      const caseCount = caseStats?.filter(item => item.case_type === category).length || 0
      const questionCount = questionStats?.filter(item => item.category === category).length || 0
      const totalCount = caseCount + questionCount
      
      return {
        category,
        count: totalCount,
        growth: Math.floor(Math.random() * 20) - 10 // 임시 성장률 (실제로는 이전 기간과 비교)
      }
    }).sort((a, b) => b.count - a.count)
  }

  const fetchRecentActivity = async () => {
    // 최근 사건, 질문, 답변을 합쳐서 시간순으로 정렬
    const activities = []

    // 최근 사건
    const { data: recentCases } = await supabase
      .from('reviews')
      .select('id, title, created_at')
      .eq('status', 'PUBLISHED')
      .order('created_at', { ascending: false })
      .limit(5)

    recentCases?.forEach(item => {
      activities.push({
        type: 'case' as const,
        title: item.title,
        id: item.id,
        created_at: item.created_at
      })
    })

    // 최근 질문
    const { data: recentQuestions } = await supabase
      .from('questions')
      .select('id, title, created_at')
      .order('created_at', { ascending: false })
      .limit(5)

    recentQuestions?.forEach(item => {
      activities.push({
        type: 'question' as const,
        title: item.title,
        id: item.id,
        created_at: item.created_at
      })
    })

    // 시간순 정렬
    return activities
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10)
  }

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      'RENTAL': '임대차분쟁',
      'TRAFFIC': '교통사고',
      'LABOR': '노동분쟁',
      'FAMILY': '가족관계',
      'CIVIL': '민사일반',
      'CRIMINAL': '형사사건',
      'ADMINISTRATIVE': '행정소송',
      'CONTRACT': '계약분쟁',
      'CONSUMER': '소비자분쟁',
      'OTHER': '기타'
    }
    return labels[category] || category
  }

  const getCategoryEmoji = (category: string) => {
    const emojis: Record<string, string> = {
      'RENTAL': '🏠',
      'TRAFFIC': '🚗',
      'LABOR': '💼',
      'FAMILY': '👨‍👩‍👧‍👦',
      'CIVIL': '⚖️',
      'CRIMINAL': '🚨',
      'ADMINISTRATIVE': '🏛️',
      'CONTRACT': '📝',
      'CONSUMER': '🛒',
      'OTHER': '📋'
    }
    return emojis[category] || '📋'
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return '방금 전'
    if (diffInHours < 24) return `${diffInHours}시간 전`
    if (diffInHours < 24 * 7) return `${Math.floor(diffInHours / 24)}일 전`
    return date.toLocaleDateString()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">트렌드</h1>
              <p className="text-gray-600 mt-2">인기 사건과 법률 동향을 확인하세요</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="week">최근 1주일</option>
                <option value="month">최근 1개월</option>
                <option value="all">전체 기간</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="space-y-3">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="h-4 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 인기 사건 */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                🔥 인기 사건
              </h2>
              <div className="space-y-4">
                {trendData.popularCases.slice(0, 5).map((item, index) => (
                  <Link
                    key={item.id}
                    href={`/case/${item.id}`}
                    className="block p-4 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{getCategoryLabel(item.case_type)}</span>
                          <span>👀 {item.view_count.toLocaleString()}</span>
                          <span>❤️ {item.like_count}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* 인기 질문 */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                ❓ 인기 질문
              </h2>
              <div className="space-y-4">
                {trendData.popularQuestions.slice(0, 5).map((item, index) => (
                  <Link
                    key={item.id}
                    href={`/qa/${item.id}`}
                    className="block p-4 rounded-lg border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>{getCategoryLabel(item.category)}</span>
                          <span>👀 {item.view_count.toLocaleString()}</span>
                          <span>💬 {item.answer_count}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* 카테고리별 통계 */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                📊 카테고리별 통계
              </h2>
              <div className="space-y-4">
                {trendData.categoryStats.slice(0, 6).map((item) => (
                  <div key={item.category} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getCategoryEmoji(item.category)}</span>
                      <span className="font-medium text-gray-900">
                        {getCategoryLabel(item.category)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-gray-900">
                        {item.count}
                      </span>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        item.growth > 0 
                          ? 'bg-green-100 text-green-800' 
                          : item.growth < 0 
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}>
                        {item.growth > 0 ? '+' : ''}{item.growth}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 최근 활동 */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                ⚡ 최근 활동
              </h2>
              <div className="space-y-4">
                {trendData.recentActivity.map((item, index) => (
                  <Link
                    key={`${item.type}-${item.id}-${index}`}
                    href={item.type === 'case' ? `/case/${item.id}` : `/qa/${item.id}`}
                    className="block p-3 rounded-lg border border-gray-100 hover:border-purple-200 hover:bg-purple-50 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        item.type === 'case' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {item.type === 'case' ? '📋' : '❓'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 line-clamp-1 mb-1">
                          {item.title}
                        </h3>
                        <div className="text-sm text-gray-500">
                          {getTimeAgo(item.created_at)}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 추가 통계 섹션 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6 text-center">
            <div className="text-3xl font-bold mb-2">
              {trendData.popularCases.length + trendData.popularQuestions.length}
            </div>
            <div className="text-blue-100">총 콘텐츠 수</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-6 text-center">
            <div className="text-3xl font-bold mb-2">
              {trendData.popularCases.reduce((sum, item) => sum + item.view_count, 0).toLocaleString()}
            </div>
            <div className="text-green-100">총 조회수</div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6 text-center">
            <div className="text-3xl font-bold mb-2">
              {trendData.popularCases.reduce((sum, item) => sum + item.like_count, 0)}
            </div>
            <div className="text-purple-100">총 좋아요</div>
          </div>
        </div>
      </div>
    </div>
  )
}

