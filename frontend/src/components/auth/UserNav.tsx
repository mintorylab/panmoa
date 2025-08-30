'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'

interface UserData {
  id: string
  email: string
  name: string
  user_type: 'GENERAL' | 'LAWYER' | 'LAWFIRM' | 'ADMIN'
  avatar?: string
}

export default function UserNav() {
  const [user, setUser] = useState<User | null>(null)
  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [showDropdown, setShowDropdown] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    // 현재 사용자 가져오기
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      
      if (user) {
        // 사용자 프로필 정보 가져오기
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single()
        
        if (data && !error) {
          setUserData(data)
        }
      }
      setLoading(false)
    }

    getUser()

    // 인증 상태 변경 감지
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user)
          // 프로필 정보 다시 가져오기
          const { data } = await supabase
            .from('users')
            .select('*')
            .eq('id', session.user.id)
            .single()
          if (data) setUserData(data)
        } else {
          setUser(null)
          setUserData(null)
        }
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setShowDropdown(false)
    router.push('/')
    router.refresh()
  }

  const getUserTypeLabel = (type: string) => {
    switch(type) {
      case 'GENERAL': return '일반 사용자'
      case 'LAWYER': return '변호사'
      case 'LAWFIRM': return '로펌'
      case 'ADMIN': return '관리자'
      default: return type
    }
  }

  if (loading) {
    return (
      <div className="flex items-center space-x-4">
        <div className="animate-pulse bg-gray-200 h-8 w-20 rounded"></div>
      </div>
    )
  }

  if (!user || !userData) {
    return (
      <div className="flex items-center space-x-4">
        <a
          href="/login"
          className="text-white hover:text-blue-200 transition-colors"
        >
          로그인
        </a>
        <a
          href="/signup"
          className="bg-white text-blue-900 px-4 py-2 rounded-full font-medium hover:bg-blue-50 transition-colors"
        >
          회원가입
        </a>
      </div>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center space-x-3 text-white hover:text-blue-200 transition-colors"
      >
        <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center">
          {userData.avatar ? (
            <img src={userData.avatar} alt="Profile" className="w-8 h-8 rounded-full" />
          ) : (
            <span className="text-blue-900 font-medium">
              {userData.name.charAt(0)}
            </span>
          )}
        </div>
        <div className="hidden md:block">
          <div className="text-sm font-medium">{userData.name}</div>
          <div className="text-xs text-blue-200">
            {getUserTypeLabel(userData.user_type)}
          </div>
        </div>
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
          <div className="px-4 py-2 border-b border-gray-100">
            <div className="text-sm font-medium text-gray-900">{userData.name}</div>
            <div className="text-sm text-gray-500">{userData.email}</div>
            <div className="text-xs text-blue-600 font-medium">
              {getUserTypeLabel(userData.user_type)}
            </div>
          </div>
          
          <a
            href="/profile"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            프로필
          </a>
          
          {userData.user_type === 'LAWYER' && (
            <a
              href="/lawyer-dashboard"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              변호사 대시보드
            </a>
          )}
          
          <a
            href="/bookmarks"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            북마크
          </a>
          
          <button
            onClick={handleSignOut}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            로그아웃
          </button>
        </div>
      )}

      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  )
}
