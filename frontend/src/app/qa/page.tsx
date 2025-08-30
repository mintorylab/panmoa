'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

interface Question {
  id: string
  title: string
  content: string
  category: string
  status: string
  view_count: number
  like_count: number
  answer_count: number
  is_urgent: boolean
  reward_points: number
  created_at: string
  author: {
    name: string
    user_type: string
  }
  tags: string[]
}

export default function QAPage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [selectedStatus, setSelectedStatus] = useState('ALL')
  const [sortBy, setSortBy] = useState('latest')
  
  const supabase = createClient()

  useEffect(() => {
    fetchQuestions()
  }, [selectedCategory, selectedStatus, sortBy])

  const fetchQuestions = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('questions')
        .select(`
          id,
          title,
          content,
          category,
          status,
          view_count,
          like_count,
          answer_count,
          is_urgent,
          reward_points,
          created_at,
          tags,
          author:users(name, user_type)
        `)

      if (selectedCategory !== 'ALL') {
        query = query.eq('category', selectedCategory)
      }

      if (selectedStatus !== 'ALL') {
        query = query.eq('status', selectedStatus)
      }

      // 정렬
      switch (sortBy) {
        case 'popular':
          query = query.order('like_count', { ascending: false })
          break
        case 'views':
          query = query.order('view_count', { ascending: false })
          break
        case 'unanswered':
          query = query.eq('status', 'OPEN').order('created_at', { ascending: false })
          break
        default: // latest
          query = query.order('created_at', { ascending: false })
      }

      query = query.limit(20)

      const { data, error } = await query

      if (error) {
        throw error
      }

      setQuestions(data || [])
    } catch (error) {
      console.error('질문 목록 로딩 오류:', error)
    } finally {
      setLoading(false)
    }
  }

  const getCategoryLabel = (category: string) => {
    const categories: Record<string, string> = {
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
    return categories[category] || category
  }

  const getStatusLabel = (status: string) => {
    const statuses: Record<string, { label: string, color: string }> = {
      'OPEN': { label: '답변대기', color: 'bg-red-100 text-red-800' },
      'ANSWERED': { label: '답변완료', color: 'bg-blue-100 text-blue-800' },
      'CLOSED': { label: '종료', color: 'bg-gray-100 text-gray-800' },
      'RESOLVED': { label: '해결됨', color: 'bg-green-100 text-green-800' }
    }
    return statuses[status] || { label: status, color: 'bg-gray-100 text-gray-800' }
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
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">법률 Q&A</h1>
              <p className="text-gray-600 mt-2">법률 전문가들이 답변해드립니다</p>
            </div>
            <Link
              href="/qa/write"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              질문하기
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h3 className="font-semibold text-gray-900 mb-4">필터</h3>
              
              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  카테고리
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="ALL">전체</option>
                  <option value="RENTAL">임대차분쟁</option>
                  <option value="TRAFFIC">교통사고</option>
                  <option value="LABOR">노동분쟁</option>
                  <option value="FAMILY">가족관계</option>
                  <option value="CIVIL">민사일반</option>
                  <option value="CRIMINAL">형사사건</option>
                  <option value="CONTRACT">계약분쟁</option>
                  <option value="CONSUMER">소비자분쟁</option>
                  <option value="OTHER">기타</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  상태
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="ALL">전체</option>
                  <option value="OPEN">답변대기</option>
                  <option value="ANSWERED">답변완료</option>
                  <option value="RESOLVED">해결됨</option>
                </select>
              </div>

              {/* Sort Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  정렬
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="latest">최신순</option>
                  <option value="popular">인기순</option>
                  <option value="views">조회순</option>
                  <option value="unanswered">미답변순</option>
                </select>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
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
            ) : questions.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <div className="text-6xl mb-4">❓</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  질문이 없습니다
                </h3>
                <p className="text-gray-600 mb-6">
                  첫 번째 질문을 올려보세요!
                </p>
                <Link
                  href="/qa/write"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  질문하기
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {questions.map((question) => (
                  <div key={question.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <Link href={`/qa/${question.id}`} className="block p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          {question.is_urgent && (
                            <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                              긴급
                            </span>
                          )}
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                            {getCategoryLabel(question.category)}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusLabel(question.status).color}`}>
                            {getStatusLabel(question.status).label}
                          </span>
                          {question.reward_points > 0 && (
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">
                              💰 {question.reward_points}P
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-gray-500">
                          {getTimeAgo(question.created_at)}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                        {question.title}
                      </h3>

                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {question.content}
                      </p>

                      {question.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {question.tags.slice(0, 3).map((tag, index) => (
                            <span
                              key={index}
                              className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                            >
                              #{tag}
                            </span>
                          ))}
                          {question.tags.length > 3 && (
                            <span className="text-gray-500 text-xs">
                              +{question.tags.length - 3}개
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            👀 {question.view_count}
                          </span>
                          <span className="flex items-center gap-1">
                            ❤️ {question.like_count}
                          </span>
                          <span className="flex items-center gap-1">
                            💬 {question.answer_count}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          by {question.author.name}
                          {question.author.user_type === 'LAWYER' && (
                            <span className="ml-1 text-blue-600 font-medium">변호사</span>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

