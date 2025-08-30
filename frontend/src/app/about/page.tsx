import Link from 'next/link';

export default function About() {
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
                <li><Link href="/review/write" className="hover:opacity-80 transition-opacity">후기 쓰기</Link></li>
                <li><Link href="/about" className="opacity-80 font-semibold">서비스 소개</Link></li>
                <li><Link href="/login" className="hover:opacity-80 transition-opacity">로그인</Link></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-5 text-center relative z-10">
          <div className="inline-block mb-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-sm animate-bounce">
            ⚖️ 누구나 쉬운 법률 정보
          </div>
          <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mb-8 drop-shadow-sm">
            판례모아
          </h1>
          <p className="text-3xl text-gray-700 mb-8 leading-relaxed font-semibold">
            일반인을 위한<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">판례 기반 법률 정보 플랫폼</span>
          </p>
          <div className="bg-white/70 backdrop-blur-sm border border-blue-100 rounded-2xl p-8 max-w-4xl mx-auto shadow-xl">
            <p className="text-xl text-gray-700 leading-relaxed">
              🏠 신혼집에서 시작된 법적 문제가 이 서비스를 만들게 되었습니다.<br />
              📚 비슷한 판례를 찾아보면서 내 상황을 파악하고, 더 나은 해결책을 찾아보세요.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-800 mb-4">
              왜 <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600">판례모아</span>일까요?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-pink-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 text-center border-2 border-transparent hover:border-blue-200">
              <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-300">💡</div>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-indigo-600 mx-auto mb-4 rounded-full"></div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">변호사 상담 전 준비</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                비슷한 판례를 미리 확인하면 변호사와의 상담이 
                <span className="font-semibold text-blue-700">훨씬 구체적이고 효율적</span>으로 진행됩니다.
              </p>
            </div>
            <div className="group bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 text-center border-2 border-transparent hover:border-green-200">
              <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-300">🤝</div>
              <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-emerald-600 mx-auto mb-4 rounded-full"></div>
              <h3 className="text-2xl font-bold text-green-900 mb-4">소송 없는 해결</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                꼭 법정에 가지 않아도 되는 사건들을 미리 파악하여 
                <span className="font-semibold text-green-700">평화로운 해결책</span>을 모색할 수 있습니다.
              </p>
            </div>
            <div className="group bg-gradient-to-br from-purple-50 to-pink-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 text-center border-2 border-transparent hover:border-purple-200">
              <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-300">📚</div>
              <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-600 mx-auto mb-4 rounded-full"></div>
              <h3 className="text-2xl font-bold text-purple-900 mb-4">생활 속 법률 상식</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                법은 우리 생활과 밀접합니다. 판례를 통해 
                <span className="font-semibold text-purple-700">궁금했던 법률 상식</span>을 자연스럽게 익혀보세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-20 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 to-indigo-900/50 opacity-50"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-5xl mx-auto px-5 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-full font-bold text-sm">
              💡 Real Story
            </div>
            <h2 className="text-5xl font-black text-white mb-6">
              시작하게 된 <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">이야기</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-10 mb-10 shadow-2xl">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-2xl flex items-center justify-center text-2xl">
                  🏠
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">신혼집의 위기</h3>
                  <p className="text-blue-100 leading-relaxed text-lg">
                    신혼집에 입주했는데 갑자기 집주인이 바뀌었습니다. 
                    알고 보니 <span className="text-yellow-300 font-semibold">200여 채를 무자본 갭투자한 사람</span>이었어요.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center text-2xl">
                  😰
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">막막한 현실</h3>
                  <p className="text-blue-100 leading-relaxed text-lg">
                    법적으로 어떻게 대응해야 할지, 내 권리는 무엇인지 알 수가 없었거든요. 
                    그때 깨달았습니다. <span className="text-yellow-300 font-semibold">일반인들도 쉽게 법률 지식을 알 수 있는 무언가가 필요하다</span>고요.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center text-2xl">
                  💡
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">해결책의 발견</h3>
                  <p className="text-blue-100 leading-relaxed text-lg">
                    판례를 중심으로 한 플랫폼이면 좋겠다고 생각했습니다. 
                    비슷한 사건들을 미리 살펴보고 내 상황을 파악할 수 있다면, 
                    <span className="text-yellow-300 font-semibold">변호사를 만날 때도 훨씬 구체적인 상담</span>을 받을 수 있을 테니까요.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-white mb-4">목표</h3>
              <p className="text-blue-100 leading-relaxed">
                일반인도 판례를 통해 자신의 상황을 정확히 파악하고, 
                <span className="text-yellow-300 font-semibold">적절한 대응 방법</span>을 찾을 수 있는 환경을 만듭니다.
              </p>
            </div>
            <div className="group bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl hover:bg-white/20 transition-all duration-300">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-2xl font-bold text-white mb-4">신념</h3>
              <p className="text-blue-100 leading-relaxed">
                법은 어려운 것이 아니라 우리 생활과 밀접한 것입니다. 
                판례를 통해 <span className="text-yellow-300 font-semibold">궁금증을 해결하고 지혜</span>를 얻을 수 있어야 합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-8">문의하기</h2>
          <p className="text-lg text-gray-600 mb-8">
            판례모아에 대한 궁금한 점이나 제안사항이 있으시면 언제든 연락해주세요.
          </p>
          <div className="flex justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="font-bold text-blue-900 mb-2">이메일</h3>
              <p className="text-gray-600">contact@casemoa.co.kr</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 text-white py-16 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 to-indigo-900/30"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-400/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto px-5 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-2xl">
                  ⚖️
                </div>
                <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">판례모아</h3>
              </div>
              <p className="text-blue-100 text-lg leading-relaxed mb-6">
                일반인을 위한 판례 기반 법률 정보 플랫폼<br />
                신혼집에서 시작된 작은 아이디어가 만든 서비스입니다.
              </p>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                <p className="text-blue-200 text-sm">
                  📧 <span className="font-semibold">contact@casemoa.co.kr</span>
                </p>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">빠른 링크</h3>
              <div className="space-y-3">
                <Link href="/" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🏠 홈</Link>
                <Link href="/search" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🔍 사건 검색</Link>
                <Link href="/review" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📝 재판 후기</Link>
                <Link href="/review/write" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">✍️ 후기 쓰기</Link>
              </div>
            </div>
            
            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">도움말</h3>
              <div className="space-y-3">
                <Link href="/about" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📖 서비스 소개</Link>
                <a href="mailto:contact@casemoa.co.kr" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">💬 문의하기</a>
                <Link href="#" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">📋 이용약관</Link>
                <Link href="#" className="block text-blue-200 hover:text-white hover:translate-x-2 transition-all duration-300">🔒 개인정보처리방침</Link>
              </div>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-blue-200 text-sm">
                  &copy; 2024 판례모아. All rights reserved.
                </p>
                <p className="text-blue-300 text-xs mt-1">
                  Made with ❤️ for everyone who needs legal guidance
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
                  <span className="text-blue-200 text-sm font-medium">🌟 Better Legal Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}



