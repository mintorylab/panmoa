'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

interface Review {
  id: string
  title: string
  content: string
  summary?: string
  litigation_type: string
  case_type: string
  has_judgment: boolean
  case_number?: string
  court?: string
  judgment_date?: string
  view_count: number
  like_count: number
  tags: string[]
  created_at: string
  updated_at: string
  author: {
    id: string
    name: string
    user_type: string
    avatar?: string
  }
}

interface Comment {
  id: string
  content: string
  created_at: string
  author: {
    name: string
    user_type: string
    avatar?: string
  }
}

export default function ReviewDetailPage() {
  const [review, setReview] = useState<Review | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [user, setUser] = useState<any>(null)

  const params = useParams()
  const router = useRouter()
  const supabase = createClient()
  const reviewId = params?.id as string

  useEffect(() => {
    if (reviewId) {
      fetchReview()
      fetchComments()
      checkUserAuth()
    }
  }, [reviewId])

  const checkUserAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    setUser(user)
    
    if (user) {
      // 좋아요 상태 확인
      const { data: likeData } = await supabase
        .from('likes')
        .select('id')
        .eq('user_id', user.id)
        .eq('review_id', reviewId)
        .single()
      
      setIsLiked(!!likeData)

      // 북마크 상태 확인
      const { data: bookmarkData } = await supabase
        .from('bookmarks')
        .select('id')
        .eq('user_id', user.id)
        .eq('review_id', reviewId)
        .single()
      
      setIsBookmarked(!!bookmarkData)
    }
  }

  const fetchReview = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          author:users(id, name, user_type, avatar)
        `)
        .eq('id', reviewId)
        .eq('status', 'PUBLISHED')
        .single()

      if (error) throw error

      setReview(data)
      
      // 조회수 증가
      await supabase.rpc('increment_view_count', {
        content_type: 'review',
        content_id: reviewId
      })

    } catch (err) {
      console.error('후기 로딩 오류:', err)
      setError('후기를 불러올 수 없습니다.')
    } finally {
      setLoading(false)
    }
  }

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select(`
          *,
          author:users(name, user_type, avatar)
        `)
        .eq('review_id', reviewId)
        .eq('status', 'PUBLISHED')
        .order('created_at', { ascending: true })

      if (error) throw error
      setComments(data || [])
    } catch (err) {
      console.error('댓글 로딩 오류:', err)
    }
  }

  const handleLike = async () => {
    if (!user) {
      router.push('/login')
      return
    }

    try {
      if (isLiked) {
        await supabase
          .from('likes')
          .delete()
          .eq('user_id', user.id)
          .eq('review_id', reviewId)
        setIsLiked(false)
      } else {
        await supabase
          .from('likes')
          .insert({
            user_id: user.id,
            review_id: reviewId
          })
        setIsLiked(true)
      }
    } catch (err) {
      console.error('좋아요 오류:', err)
    }
  }

  const handleBookmark = async () => {
    if (!user) {
      router.push('/login')
      return
    }

    try {
      if (isBookmarked) {
        await supabase
          .from('bookmarks')
          .delete()
          .eq('user_id', user.id)
          .eq('review_id', reviewId)
        setIsBookmarked(false)
      } else {
        await supabase
          .from('bookmarks')
          .insert({
            user_id: user.id,
            review_id: reviewId
          })
        setIsBookmarked(true)
      }
    } catch (err) {
      console.error('북마크 오류:', err)
    }
  }

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) {
      router.push('/login')
      return
    }

    if (!newComment.trim()) return

    try {
      const { error } = await supabase
        .from('comments')
        .insert({
          content: newComment.trim(),
          author_id: user.id,
          review_id: reviewId
        })

      if (error) throw error

      setNewComment('')
      fetchComments() // 댓글 목록 새로고침
    } catch (err) {
      console.error('댓글 작성 오류:', err)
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

  const getLitigationTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      'SELF': '셀프 소송',
      'LAWYER': '변호사 도움',
      'PRE_LITIGATION': '소송 전 대응'
    }
    return types[type] || type
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="h-64 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !review) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-4">😔</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {error || '후기를 찾을 수 없습니다'}
          </h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 헤더 */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-blue-600">홈</Link>
            <span>›</span>
            <Link href="/review" className="hover:text-blue-600">후기</Link>
            <span>›</span>
            <span>상세보기</span>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {review.title}
                </h1>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {getCaseTypeLabel(review.case_type)}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full">
                    {getLitigationTypeLabel(review.litigation_type)}
                  </span>
                  <span className={`px-3 py-1 rounded-full ${
                    review.has_judgment 
                      ? 'bg-purple-100 text-purple-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {review.has_judgment ? '판결문 있음' : '경험담'}
                  </span>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center">
                      {review.author.avatar ? (
                        <img src={review.author.avatar} alt="Profile" className="w-8 h-8 rounded-full" />
                      ) : (
                        <span className="text-blue-900 font-medium text-sm">
                          {review.author.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <span>{review.author.name}</span>
                    <span className="text-xs text-gray-400">
                      {review.author.user_type === 'LAWYER' ? '변호사' : '일반 사용자'}
                    </span>
                  </div>
                  <span>{formatDate(review.created_at)}</span>
                  <span>조회 {review.view_count}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isLiked
                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {isLiked ? '❤️' : '🤍'} {review.like_count}
                </button>
                <button
                  onClick={handleBookmark}
                  className={`p-2 rounded-lg transition-colors ${
                    isBookmarked
                      ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {isBookmarked ? '🔖' : '📌'}
                </button>
              </div>
            </div>

            {/* 사건 정보 */}
            {(review.case_number || review.court || review.judgment_date) && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">사건 정보</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  {review.case_number && (
                    <div>
                      <span className="text-gray-500">사건번호:</span>
                      <span className="ml-2 font-medium">{review.case_number}</span>
                    </div>
                  )}
                  {review.court && (
                    <div>
                      <span className="text-gray-500">법원:</span>
                      <span className="ml-2 font-medium">{review.court}</span>
                    </div>
                  )}
                  {review.judgment_date && (
                    <div>
                      <span className="text-gray-500">판결일:</span>
                      <span className="ml-2 font-medium">{formatDate(review.judgment_date)}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* AI 요약 */}
            {review.summary && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">🤖 AI 요약</h3>
                <p className="text-blue-800">{review.summary}</p>
              </div>
            )}

            {/* 태그 */}
            {review.tags && review.tags.length > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {review.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 본문 */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
              {review.content}
            </div>
          </div>
        </div>

        {/* 댓글 섹션 */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            댓글 {comments.length}개
          </h3>

          {/* 댓글 작성 */}
          {user ? (
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="댓글을 작성해주세요..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  댓글 작성
                </button>
              </div>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-gray-600 mb-2">댓글을 작성하려면 로그인이 필요합니다.</p>
              <Link
                href="/login"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                로그인하기
              </Link>
            </div>
          )}

          {/* 댓글 목록 */}
          <div className="space-y-6">
            {comments.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                아직 댓글이 없습니다. 첫 번째 댓글을 작성해보세요!
              </div>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="border-b border-gray-100 pb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      {comment.author.avatar ? (
                        <img src={comment.author.avatar} alt="Profile" className="w-10 h-10 rounded-full" />
                      ) : (
                        <span className="text-gray-600 font-medium">
                          {comment.author.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-gray-900">
                          {comment.author.name}
                        </span>
                        {comment.author.user_type === 'LAWYER' && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">
                            변호사
                          </span>
                        )}
                        <span className="text-sm text-gray-500">
                          {formatDate(comment.created_at)}
                        </span>
                      </div>
                      <p className="text-gray-800 whitespace-pre-wrap">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}