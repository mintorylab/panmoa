import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { createClient } from '@/lib/supabase/server'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { query, caseType, hasJudgment } = await request.json()

    if (!query) {
      return NextResponse.json({ error: '검색어를 입력해주세요.' }, { status: 400 })
    }

    // 1. OpenAI로 검색어 의도 분석 및 키워드 추출
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `당신은 법률 검색 전문가입니다. 사용자의 검색어를 분석하여 관련된 법률 키워드와 사건 유형을 추출해주세요.
          
응답 형식:
{
  "keywords": ["키워드1", "키워드2", "키워드3"],
  "caseType": "CIVIL|CRIMINAL|ADMINISTRATIVE|FAMILY|LABOR|OTHER",
  "searchTerms": ["검색용어1", "검색용어2"],
  "intent": "사용자 의도 설명"
}`
        },
        {
          role: "user",
          content: query
        }
      ],
      temperature: 0.3,
    })

    let aiAnalysis
    try {
      aiAnalysis = JSON.parse(completion.choices[0].message.content || '{}')
    } catch {
      aiAnalysis = {
        keywords: [query],
        searchTerms: [query],
        intent: "일반 검색"
      }
    }

    // 2. Supabase에서 AI 분석 결과로 검색
    const supabase = createClient()
    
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

    // AI가 추출한 키워드들로 검색
    const searchTerms = aiAnalysis.searchTerms || [query]
    const searchConditions = searchTerms.map(term => 
      `title.ilike.%${term}%, summary.ilike.%${term}%, tags.cs.{${term}}`
    ).join(', ')
    
    queryBuilder = queryBuilder.or(searchConditions)

    // AI가 추천한 사건 유형이 있으면 적용
    if (aiAnalysis.caseType && caseType === 'ALL') {
      queryBuilder = queryBuilder.eq('case_type', aiAnalysis.caseType)
    } else if (caseType !== 'ALL') {
      queryBuilder = queryBuilder.eq('case_type', caseType)
    }

    // 판결문 유무 필터
    if (hasJudgment !== null) {
      queryBuilder = queryBuilder.eq('has_judgment', hasJudgment === 'true')
    }

    // 관련도 순으로 정렬 (좋아요 + 조회수 조합)
    queryBuilder = queryBuilder.order('like_count', { ascending: false })
    queryBuilder = queryBuilder.limit(20)

    const { data: searchResults, error } = await queryBuilder

    if (error) {
      throw error
    }

    // 3. 검색 결과를 AI로 재정렬 및 요약
    if (searchResults && searchResults.length > 0) {
      const summaryCompletion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `검색 결과를 분석하여 사용자 질문에 가장 적합한 순서로 정렬하고, 간단한 검색 요약을 제공해주세요.
            
응답 형식:
{
  "summary": "검색 결과 요약 (2-3문장)",
  "recommendations": ["추천 검색어1", "추천 검색어2"],
  "resultIds": [가장관련도높은순서로정렬된ID배열]
}`
          },
          {
            role: "user",
            content: `검색어: "${query}"
검색 결과: ${JSON.stringify(searchResults.map(r => ({
              id: r.id,
              title: r.title,
              summary: r.summary?.substring(0, 100),
              case_type: r.case_type,
              tags: r.tags
            })))}`
          }
        ],
        temperature: 0.3,
      })

      let aiSummary
      try {
        aiSummary = JSON.parse(summaryCompletion.choices[0].message.content || '{}')
      } catch {
        aiSummary = {
          summary: `"${query}"에 대한 ${searchResults.length}개의 검색 결과를 찾았습니다.`,
          recommendations: [],
          resultIds: searchResults.map(r => r.id)
        }
      }

      // AI 추천 순서로 결과 재정렬
      const reorderedResults = aiSummary.resultIds
        ?.map((id: number) => searchResults.find(r => r.id === id))
        .filter(Boolean) || searchResults

      return NextResponse.json({
        results: reorderedResults,
        totalCount: searchResults.length,
        aiAnalysis: {
          intent: aiAnalysis.intent,
          keywords: aiAnalysis.keywords,
          summary: aiSummary.summary,
          recommendations: aiSummary.recommendations
        }
      })
    }

    return NextResponse.json({
      results: [],
      totalCount: 0,
      aiAnalysis: {
        intent: aiAnalysis.intent,
        keywords: aiAnalysis.keywords,
        summary: `"${query}"와 관련된 검색 결과를 찾지 못했습니다.`,
        recommendations: aiAnalysis.keywords || []
      }
    })

  } catch (error) {
    console.error('AI 검색 오류:', error)
    return NextResponse.json(
      { error: 'AI 검색 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

