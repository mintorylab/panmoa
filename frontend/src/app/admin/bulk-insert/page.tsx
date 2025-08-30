'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface CaseData {
  title: string
  summary: string
  case_type: string
  overview: string
  quote: string
  points: string
  issues: string
  content: string
  tags: string[]
  has_judgment: boolean
  court_name?: string
  case_number?: string
  judgment_date?: string
}

export default function BulkInsertPage() {
  const [csvData, setCsvData] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  
  const supabase = createClient()

  // CSV 형태로 데이터 입력받아서 일괄 저장
  const handleBulkInsert = async () => {
    if (!csvData.trim()) {
      alert('데이터를 입력해주세요.')
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const lines = csvData.trim().split('\n')
      const cases: CaseData[] = []

      // CSV 파싱 (간단한 형태)
      for (let i = 1; i < lines.length; i++) { // 첫 줄은 헤더
        const columns = lines[i].split('|') // 파이프로 구분
        if (columns.length >= 8) {
          cases.push({
            title: columns[0].trim(),
            summary: columns[1].trim(),
            case_type: columns[2].trim(),
            overview: columns[3].trim(),
            quote: columns[4].trim(),
            points: columns[5].trim(),
            issues: columns[6].trim(),
            content: columns[7].trim(),
            tags: columns[8] ? columns[8].split(',').map(t => t.trim()) : [],
            has_judgment: columns[9] === 'true',
            court_name: columns[10] || '',
            case_number: columns[11] || '',
            judgment_date: columns[12] || null
          })
        }
      }

      // 현재 로그인된 사용자 확인
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        throw new Error('로그인이 필요합니다.')
      }

      // 일괄 삽입
      const insertData = cases.map(caseData => ({
        ...caseData,
        author_id: user.id,
        status: 'PUBLISHED',
        privacy_type: 'PUBLIC',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }))

      const { data, error } = await supabase
        .from('reviews')
        .insert(insertData)

      if (error) {
        throw error
      }

      setResult(`성공적으로 ${cases.length}개의 사건을 저장했습니다.`)
      setCsvData('')

    } catch (error) {
      console.error('일괄 저장 오류:', error)
      setResult(`오류 발생: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  // 샘플 데이터 생성
  const generateSampleData = () => {
    const sampleCsv = `title|summary|case_type|overview|quote|points|issues|content|tags|has_judgment|court_name|case_number|judgment_date
전세보증금 반환 거부 승소 사례|집주인이 전세보증금을 반환하지 않아 소송을 통해 승소한 사례|RENTAL|임대차계약 종료 후 보증금 반환을 거부하는 임대인을 상대로 한 소송 사건입니다. 임차인이 계약 만료 후 보증금 반환을 요구했으나 임대인이 각종 핑계로 반환을 거부하여 법적 분쟁이 발생했습니다.|임대인은 임대차계약 종료시 보증금을 반환할 의무가 있다|1. 계약종료 통지서 발송\n2. 보증금 반환 요구서 발송\n3. 내용증명 발송\n4. 소송 제기 및 승소|Q: 보증금 반환 시기는 언제인가요?\nA: 임대차계약 종료와 동시에 반환 의무가 발생합니다.\n\nQ: 임대인이 반환을 거부하면 어떻게 하나요?\nA: 내용증명을 보내고 소송을 제기할 수 있습니다.|본 사건은 서울 강남구 소재 아파트 전세계약에서 발생한 보증금 반환 분쟁 사례입니다. 임차인 A씨는 2년간의 전세계약 만료 후 보증금 3억원의 반환을 요구했으나, 임대인 B씨가 집 수리비 등을 이유로 반환을 거부했습니다. 법원은 임대인의 주장을 받아들이지 않고 전액 반환을 명령했습니다.|전세,보증금,임대차,소송,승소|true|서울중앙지방법원|2023가합12345|2023-08-15
교통사고 과실비율 20:80 판결|신호위반 차량과의 사고에서 피해자 과실 20%로 인정된 사례|TRAFFIC|교차로에서 발생한 교통사고의 과실비율 판단 사건입니다. 신호를 위반한 가해차량과 황색신호에서 진행한 피해차량 간의 충돌사고로 과실비율이 쟁점이 되었습니다.|신호를 위반한 차량의 과실이 더 크다고 할 것이나, 피해자도 주의의무를 다하지 못한 면이 있다|1. 사고 경위 및 현장 분석\n2. 신호등 작동 상황 확인\n3. 블랙박스 영상 분석\n4. 과실비율 산정 기준 적용|Q: 과실비율은 어떻게 정해지나요?\nA: 사고 상황, 법규 위반 정도, 주의의무 이행 여부 등을 종합적으로 판단합니다.\n\nQ: 황색신호에서 진행해도 과실이 있나요?\nA: 안전하게 정지할 수 있었다면 과실이 인정될 수 있습니다.|부산 해운대구 교차로에서 발생한 교통사고 사건입니다. 가해차량은 적색신호를 위반하여 직진했고, 피해차량은 황색신호 상황에서 좌회전을 시도하다 충돌했습니다. 법원은 가해차량의 신호위반이 주된 원인이지만 피해차량도 황색신호에서 안전 확인 의무를 소홀히 했다고 판단했습니다.|교통사고,과실비율,신호위반,황색신호|true|부산지방법원|2023나56789|2023-09-20
부당해고 복직 및 임금 지급 명령|정당한 사유 없이 해고된 근로자의 복직 및 밀린 임금 지급 승소 사례|LABOR|회사의 경영난을 이유로 한 정리해고가 부당해고로 판단된 사건입니다. 근로자는 해고 무효 확인 및 복직을 요구했습니다.|정리해고는 긴급한 경영상 필요에 의해서만 가능하며, 해고 회피 노력이 선행되어야 한다|1. 경영상 해고 요건 검토\n2. 해고 회피 노력 확인\n3. 해고 절차의 적법성 검토\n4. 복직 및 임금 지급 명령|Q: 정리해고의 요건은 무엇인가요?\nA: 긴급한 경영상 필요성, 해고 회피 노력, 합리적 해고 기준, 적법한 절차가 모두 충족되어야 합니다.\n\nQ: 부당해고시 어떤 구제를 받을 수 있나요?\nA: 복직, 밀린 임금, 정신적 피해에 대한 위자료를 청구할 수 있습니다.|서울 소재 중소기업에서 근무하던 C씨가 회사의 일방적인 해고 통보를 받은 사건입니다. 회사는 코로나19로 인한 경영난을 이유로 했지만, 법원은 해고 회피를 위한 충분한 노력이 없었고 절차도 부적절했다고 판단했습니다.|부당해고,정리해고,복직,임금,노동법|true|서울남부지방법원|2023가합78901|2023-10-10
층간소음 위자료 100만원 인정|윗집 층간소음으로 인한 정신적 피해 위자료 지급 판결|CIVIL|아파트 층간소음으로 인한 손해배상 청구 사건입니다. 지속적인 소음 피해로 수면장애와 스트레스를 받은 피해자가 위자료를 청구했습니다.|층간소음으로 인한 정신적 피해가 인정되는 경우 상당한 위자료를 지급해야 한다|1. 층간소음 측정 및 기록\n2. 의학적 피해 입증\n3. 가해자의 고의성 확인\n4. 위자료 산정 기준 적용|Q: 층간소음 기준은 어떻게 되나요?\nA: 주간 45dB, 야간 40dB을 초과하면 소음으로 인정됩니다.\n\nQ: 위자료는 얼마나 받을 수 있나요?\nA: 피해 정도와 기간에 따라 50만원~300만원 정도가 일반적입니다.|인천 소재 아파트에서 발생한 층간소음 분쟁 사례입니다. 아래층 거주자 D씨는 윗집의 지속적인 발걸음 소음과 가구 끄는 소리로 1년간 고통받았고, 소음측정 결과 기준치를 크게 초과하는 것으로 확인되었습니다.|층간소음,위자료,아파트,소음측정|true|인천지방법원|2023가단23456|2023-11-05
의료사고 손해배상 2000만원 인정|수술 중 의료진 과실로 인한 합병증 발생 손해배상 사례|CIVIL|성형수술 중 의료진의 과실로 신경 손상이 발생한 의료사고 사건입니다. 환자는 의료진의 주의의무 위반을 주장했습니다.|의료진은 환자의 생명과 건강을 보호할 주의의무가 있으며, 이를 위반시 손해배상 책임을 진다|1. 의료진의 주의의무 범위 확인\n2. 의료 과실 여부 판단\n3. 인과관계 입증\n4. 손해액 산정|Q: 의료사고 입증은 어떻게 하나요?\nA: 의료진의 과실, 손해 발생, 인과관계를 모두 입증해야 합니다.\n\nQ: 의료사고 손해배상 범위는?\nA: 치료비, 위자료, 일실수입, 향후 치료비 등이 포함됩니다.|강남 소재 성형외과에서 발생한 의료사고 사례입니다. 환자 E씨는 코 성형수술을 받던 중 의료진의 부주의로 신경이 손상되어 안면 마비 후유증이 발생했습니다. 의료진측은 불가항력이라고 주장했으나 법원은 과실을 인정했습니다.|의료사고,성형수술,손해배상,의료과실|true|서울중앙지방법원|2023가합34567|2023-12-01
이혼 위자료 및 재산분할 판결|불륜으로 인한 이혼에서 위자료 500만원 및 재산분할 50% 인정|FAMILY|배우자의 불륜으로 인한 이혼 청구 사건입니다. 혼인 파탄의 책임과 재산분할 비율이 주요 쟁점이었습니다.|혼인을 파탄에 이르게 한 유책배우자는 상당한 위자료를 지급해야 한다|1. 불륜 사실 입증\n2. 혼인 파탄 책임 확인\n3. 재산형성 기여도 평가\n4. 위자료 및 재산분할 결정|Q: 이혼 위자료 기준은 무엇인가요?\nA: 유책 정도, 혼인 기간, 경제력, 자녀 유무 등을 종합 고려합니다.\n\nQ: 재산분할은 어떻게 하나요?\nA: 원칙적으로 50:50이지만 기여도에 따라 조정될 수 있습니다.|서울 거주 부부의 이혼 사건입니다. 남편 F씨의 지속적인 불륜이 발각되어 아내 G씨가 이혼을 청구했습니다. 15년 혼인 기간 중 형성된 부동산과 예금에 대해 재산분할과 위자료가 쟁점이 되었습니다.|이혼,위자료,재산분할,불륜,혼인파탄|true|서울가정법원|2023드합45678|2023-07-25`
    
    setCsvData(sampleCsv)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            사건 데이터 일괄 등록 (관리자용)
          </h1>
          
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-medium text-yellow-800 mb-2">사용법:</h3>
            <p className="text-sm text-yellow-700 mb-2">
              CSV 형식으로 데이터를 입력하세요. 각 컬럼은 파이프(|)로 구분합니다.
            </p>
            <p className="text-sm text-yellow-700">
              순서: 제목|요약|사건유형|개요|인용구|포인트|이슈|내용|태그|판결문유무|법원|사건번호|판결일
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CSV 데이터 입력
              </label>
              <textarea
                value={csvData}
                onChange={(e) => setCsvData(e.target.value)}
                placeholder="CSV 데이터를 입력하세요..."
                className="w-full h-64 px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none font-mono text-sm"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={generateSampleData}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                샘플 데이터 생성
              </button>
              
              <button
                onClick={handleBulkInsert}
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
              >
                {loading ? '저장 중...' : '일괄 저장'}
              </button>
            </div>

            {result && (
              <div className={`p-4 rounded-lg ${
                result.includes('성공') 
                  ? 'bg-green-50 border border-green-200 text-green-700'
                  : 'bg-red-50 border border-red-200 text-red-700'
              }`}>
                {result}
              </div>
            )}
          </div>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">사건 유형 코드:</h3>
            <div className="text-sm text-blue-700 grid grid-cols-2 gap-2">
              <div>RENTAL: 임대차분쟁</div>
              <div>TRAFFIC: 교통사고</div>
              <div>LABOR: 노동분쟁</div>
              <div>FAMILY: 가족관계</div>
              <div>CIVIL: 민사일반</div>
              <div>CRIMINAL: 형사사건</div>
              <div>ADMINISTRATIVE: 행정소송</div>
              <div>OTHER: 기타</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
