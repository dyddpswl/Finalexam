import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '사례 기반 AI 수업설계 생성기 | EduAI Generator',
  description: '공교육 교사를 위한 실제 사례 및 현실 문제 상황 중심의 AI 수업지도안 생성기. 학교급, 학년, 교과, 수업 주제에 맞는 최적의 루브릭과 활동지를 제공합니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-100">
        {children}
      </body>
    </html>
  );
}
