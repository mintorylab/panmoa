'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function WriteQuestionPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'OTHER',
    tags: [] as string[],
    is_anonymous: false,
    is_urgent: false,
    reward_points: 0
  })

  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('로그인이 필요합니다.')
      router.push('/login')
      return
    }
    setUser(user)
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
      e.preventDefault()
      const newTag = e.currentTarget.value.trim()
      if (!formData.tags.includes(newTag) && formData.tags.length < 5) {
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
    
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('제목과 내용을 모두 입력해주세요.')
      return
    }

    setLoading(true)

    try {
      const { data, error } = await supabase
        .from('questions')
        .insert({
          title: formData.title.trim(),
          content: formData.content.trim(),
          category: formData.category,
          author_id: user.id,
          tags: formData.tags,
          is_anonymous: formData.is_anonymous,
          is_urgent: formData.is_urgent,
          reward_points: formData.reward_points
        })
        .select()
        .single()

      if (error) {
        throw error
      }

      alert('질문이 성공적으로 등록되었습니다!')
      router.push(`/qa/${data.id}`)

    } catch (error) {
      console.error('질문 등록 오류:', error)
      alert('질문 등록 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">사용자 확인 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">질문하기</h1>
          <p className="text-gray-600 mt-2">법률 전문가들이 답변해드립니다</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8">
          {/* 제목 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              질문 제목 *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="구체적이고 명확한 제목을 작성해주세요"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              maxLength={100}
            />
            <div className="text-right text-sm text-gray-500 mt-1">
              {formData.title.length}/100
            </div>
          </div>

          {/* 카테고리 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              카테고리 *
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            >
              <option value="RENTAL">임대차분쟁</option>
              <option value="TRAFFIC">교통사고</option>
              <option value="LABOR">노동분쟁</option>
              <option value="FAMILY">가족관계</option>
              <option value="CIVIL">민사일반</option>
              <option value="CRIMINAL">형사사건</option>
              <option value="ADMINISTRATIVE">행정소송</option>
              <option value="CONTRACT">계약분쟁</option>
              <option value="CONSUMER">소비자분쟁</option>
              <option value="OTHER">기타</option>
            </select>
          </div>

          {/* 내용 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              질문 내용 *
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="상황을 자세히 설명해주세요. 구체적인 정보가 많을수록 정확한 답변을 받을 수 있습니다."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              rows={10}
            />
            <div className="text-right text-sm text-gray-500 mt-1">
              {formData.content.length}자
            </div>
          </div>

          {/* 태그 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              태그 (최대 5개)
            </label>
            <input
              type="text"
              onKeyDown={handleTagInput}
              placeholder="태그를 입력하고 Enter를 누르세요"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            />
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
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

          {/* 옵션들 */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="is_urgent"
                checked={formData.is_urgent}
                onChange={(e) => handleInputChange('is_urgent', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_urgent" className="ml-2 block text-sm text-gray-700">
                긴급 질문 (빠른 답변이 필요한 경우)
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="is_anonymous"
                checked={formData.is_anonymous}
                onChange={(e) => handleInputChange('is_anonymous', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_anonymous" className="ml-2 block text-sm text-gray-700">
                익명으로 질문하기
              </label>
            </div>

            <div className="flex items-center gap-4">
              <label className="block text-sm text-gray-700">
                현상금 포인트:
              </label>
              <select
                value={formData.reward_points}
                onChange={(e) => handleInputChange('reward_points', parseInt(e.target.value))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value={0}>없음</option>
                <option value={100}>100P</option>
                <option value={500}>500P</option>
                <option value={1000}>1,000P</option>
                <option value={5000}>5,000P</option>
              </select>
              <span className="text-sm text-gray-500">
                (좋은 답변에 대한 보상)
              </span>
            </div>
          </div>

          {/* 작성 가이드 */}
          <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">좋은 질문 작성 팁</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• 상황을 구체적으로 설명해주세요</li>
              <li>• 관련 문서나 계약서 내용을 포함해주세요</li>
              <li>• 이미 시도해본 해결 방법이 있다면 알려주세요</li>
              <li>• 개인정보는 포함하지 마세요</li>
            </ul>
          </div>

          {/* 버튼들 */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={loading || !formData.title.trim() || !formData.content.trim()}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              {loading ? '등록 중...' : '질문 등록'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

