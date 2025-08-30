'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

interface ViralCaseData {
  id: string
  title: string
  summary: string
  case_type: string
  overview: string
  quote: string
  points: string
  issues: string
  tags: string[]
  has_judgment: boolean
  court_name?: string
  case_number?: string
  judgment_date?: string
  like_count: number
  view_count: number
  created_at: string
  author: {
    name: string
    user_type: string
  }
}

export default function ViralCasePage() {
  const params = useParams();
  const caseId = params.id as string;
  const supabase = createClient()
  
  const [caseData, setCaseData] = useState<ViralCaseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    fetchCaseData()
  }, [caseId])

  const fetchCaseData = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          id,
          title,
          summary,
          case_type,
          overview,
          quote,
          points,
          issues,
          tags,
          has_judgment,
          court_name,
          case_number,
          judgment_date,
          like_count,
          view_count,
          created_at,
          author:users(name, user_type)
        `)
        .eq('id', caseId)
        .eq('status', 'PUBLISHED')
        .single()

      if (error) {
        throw error
      }

      setCaseData(data)
      
      // 조회수 증가
      await supabase.rpc('increment_view_count', { review_id: caseId })
      
    } catch (err) {
      console.error('사건 데이터 로딩 오류:', err)
      setError('사건 정보를 불러올 수 없습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async () => {
    if (!caseData) return
    
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        alert('좋아요를 누르려면 로그인이 필요합니다.')
        return
      }

      if (liked) {
        // 좋아요 취소
        await supabase
          .from('likes')
          .delete()
          .eq('user_id', user.id)
          .eq('review_id', caseId)
      } else {
        // 좋아요 추가
        await supabase
          .from('likes')
          .insert({ user_id: user.id, review_id: caseId })
      }

      setLiked(!liked)
      setCaseData(prev => prev ? {
        ...prev,
        like_count: liked ? prev.like_count - 1 : prev.like_count + 1
      } : null)

    } catch (err) {
      console.error('좋아요 오류:', err)
    }
  }

  const shareToSNS = (platform: string) => {
    const url = window.location.href
    const text = `${caseData?.title} - 판례모아에서 확인하세요!`
    
    let shareUrl = ''
    switch (platform) {
      case 'kakao':
        shareUrl = `https://story.kakao.com/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
        break
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
        break
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
        break
      case 'copy':
        navigator.clipboard.writeText(url)
        alert('링크가 복사되었습니다!')
        return
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400')
    }
  }

  const getCaseTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      'RENTAL': '임대차분쟁',
      'TRAFFIC': '교통사고',
      'LABOR': '노동분쟁',
      'FAMILY': '가족관계',
      'CIVIL': '민사일반',
      'CRIMINAL': '형사사건',
      'ADMINISTRATIVE': '행정소송',
      'OTHER': '기타'
    }
    return types[type] || type
  }

  const getCaseTypeEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      'RENTAL': '🏠',
      'TRAFFIC': '🚗',
      'LABOR': '💼',
      'FAMILY': '👨‍👩‍👧‍👦',
      'CIVIL': '⚖️',
      'CRIMINAL': '🚨',
      'ADMINISTRATIVE': '🏛️',
      'OTHER': '📋'
    }
    return emojis[type] || '📋'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-pink-600 p-4 flex items-center justify-center">
        <div className="max-w-lg mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">사건 정보를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (error || !caseData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-pink-600 p-4 flex items-center justify-center">
        <div className="max-w-lg mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl p-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p className="text-gray-600 mb-6">{error || '사건을 찾을 수 없습니다.'}</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-pink-600 p-4">
      <div className="max-w-lg mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-purple-800 text-white p-8 text-center relative">
          <div className="absolute top-4 right-4">
            <Link 
              href={`/case/${caseId}`}
              className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm hover:bg-opacity-30 transition-all"
            >
              자세히 보기
            </Link>
          </div>
          
          <div className="inline-flex items-center gap-3 bg-white bg-opacity-25 text-white px-6 py-3 rounded-full text-lg font-bold mb-6">
            <span className="text-2xl">{getCaseTypeEmoji(caseData.case_type)}</span>
            {getCaseTypeLabel(caseData.case_type)}
          </div>
          
          <h1 className="text-2xl font-black leading-tight mb-4">
            {caseData.title}
          </h1>
          
          <div className="text-sm bg-white bg-opacity-20 px-4 py-2 rounded-full">
            {caseData.court_name && `${caseData.court_name} | `}
            {caseData.judgment_date && new Date(caseData.judgment_date).toLocaleDateString()}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gray-50 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              👀 {caseData.view_count.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              ❤️ {caseData.like_count.toLocaleString()}
            </span>
          </div>
          <div className="text-xs text-gray-500">
            by {caseData.author.name}
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8">
          {/* Summary */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl mb-6">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📝</span>
              한줄 요약
            </h3>
            <p className="text-gray-700 leading-relaxed font-medium">
              {caseData.summary}
            </p>
          </div>

          {/* Key Quote */}
          {caseData.quote && (
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-6 rounded-2xl mb-6 text-center relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center">
                💬
              </div>
              <div className="text-lg font-bold leading-relaxed mt-2">
                "{caseData.quote}"
              </div>
              <div className="text-sm opacity-90 mt-3">- 법원 판결문 중</div>
            </div>
          )}

          {/* Key Points */}
          {caseData.points && (
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-xl">🎯</span>
                핵심 포인트
              </h3>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {caseData.points}
              </div>
            </div>
          )}

          {/* Issues */}
          {caseData.issues && (
            <div className="mb-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-xl">❓</span>
                주요 쟁점
              </h3>
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-6">
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {caseData.issues}
                </div>
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-xl">🏷️</span>
              관련 태그
            </h3>
            <div className="flex flex-wrap gap-2">
              {caseData.tags.map((tag: string, index: number) => (
                <Link
                  key={index}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:from-purple-500 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleLike}
              className={`w-full p-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 ${
                liked 
                  ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white' 
                  : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-red-100 hover:to-pink-100'
              }`}
            >
              {liked ? '❤️ 좋아요 취소' : '🤍 좋아요'}
            </button>

            {/* Share Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => shareToSNS('kakao')}
                className="bg-yellow-400 text-gray-800 p-3 rounded-xl font-bold hover:bg-yellow-500 transition-colors"
              >
                📱 카카오톡
              </button>
              <button
                onClick={() => shareToSNS('copy')}
                className="bg-gray-600 text-white p-3 rounded-xl font-bold hover:bg-gray-700 transition-colors"
              >
                🔗 링크복사
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <Link 
              href="/"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              판례모아에서 더 많은 사건 보기 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}