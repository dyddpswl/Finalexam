import React from 'react';
import { BookOpen, Target, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onStart: () => void;
}

export default function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center">
      {/* 배지 */}
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-semibold mb-8 animate-fade-in">
        <Sparkles className="w-4 h-4 text-indigo-500" />
        초·중·고 공교육 교사를 위한 AI 조력자
      </div>

      {/* 헤드라인 */}
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 text-center tracking-tight leading-tight max-w-4xl mb-6">
        현실의 사례로 배우는 <br className="hidden sm:inline" />
        <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-500 bg-clip-text text-transparent">
          사례 기반 인공지능 수업설계 생성기
        </span>
      </h1>

      {/* 서브 설명 */}
      <p className="text-lg md:text-xl text-slate-600 text-center max-w-2xl mb-10 leading-relaxed">
        단순한 설명형 수업을 넘어선 참여형·PBL 중심 설계. 학교급, 학년, 활용 도구 및 현실 문제 상황을 결합하여 교실에서 바로 쓸 수 있는 구체적인 교수·학습 과정안을 설계해 보세요.
      </p>

      {/* 시작 버튼 */}
      <button
        onClick={onStart}
        className="relative group px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-indigo-200/50 hover:bg-indigo-700 active:scale-95 transition-all duration-200 cursor-pointer overflow-hidden mb-16"
      >
        <span className="relative z-10 flex items-center gap-2">
          수업설계 시작하기
          <BookOpen className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>

      {/* 특징 카드 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {/* 특징 1 */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">10가지 세부 수업 조건</h3>
          <p className="text-slate-600 leading-relaxed">
            학교급, 학생 수준, 교과, 활용 도구부터 사례 적용 방법까지 디테일하게 선택해 학급별 맞춤형 계획안을 생성합니다.
          </p>
        </div>

        {/* 특징 2 */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">현실 밀착형 사례 탑재</h3>
          <p className="text-slate-600 leading-relaxed">
            모든 차시에 실제 사례나 현실 문제 상황을 배치하여, 아이들이 흥미를 잃지 않고 문제 해결력(PBL)을 키우도록 설계합니다.
          </p>
        </div>

        {/* 특징 3 */}
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-violet-100 transition-all group">
          <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 mb-6 group-hover:bg-violet-600 group-hover:text-white transition-all">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">완성형 루브릭 및 자료</h3>
          <p className="text-slate-600 leading-relaxed">
            학습 목표, 차시별 흐름은 물론 학생용 활동지 초안, 수행평가 채점 루브릭, 지도 포인트까지 패키지로 즉시 다운로드 가능합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
