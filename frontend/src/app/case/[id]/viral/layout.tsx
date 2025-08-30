import { Metadata } from 'next'

interface Props {
  params: { id: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // 실제 구현에서는 여기서 사건 데이터를 가져와서 메타데이터 생성
  const caseId = params.id
  
  return {
    title: '판례모아 - 법률 사건 공유',
    description: '실제 법률 사건과 판례를 쉽게 이해할 수 있도록 정리한 내용입니다.',
    openGraph: {
      title: '판례모아 - 법률 사건 공유',
      description: '실제 법률 사건과 판례를 쉽게 이해할 수 있도록 정리한 내용입니다.',
      type: 'article',
      url: `https://panrye-moa.vercel.app/case/${caseId}/viral`,
      siteName: '판례모아',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: '판례모아 - 법률 정보 플랫폼',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: '판례모아 - 법률 사건 공유',
      description: '실제 법률 사건과 판례를 쉽게 이해할 수 있도록 정리한 내용입니다.',
      images: ['/og-image.png'],
    },
  }
}

export default function ViralLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

