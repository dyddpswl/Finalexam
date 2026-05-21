import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, CheckCircle, GraduationCap } from 'lucide-react';

const LOADING_STEPS = [
  { icon: <Brain className="w-5 h-5 text-indigo-500" />, text: '입력하신 10가지 설계 조건 분석 중...' },
  { icon: <GraduationCap className="w-5 h-5 text-indigo-500" />, text: '학교급과 수준에 맞는 학습 목표 설정 중...' },
  { icon: <Sparkles className="w-5 h-5 text-indigo-500" />, text: '현실의 문제 상황 및 밀착 사례 탐색 중...' },
  { icon: <Brain className="w-5 h-5 text-indigo-500" />, text: '차시별 세부 교수학습 흐름(PBL) 구체화 중...' },
  { icon: <CheckCircle className="w-5 h-5 text-indigo-500" />, text: '활동지 초안 및 평가 채점 루브릭 생성 중...' },
];

export default function LoadingState() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < LOADING_STEPS.length - 1) {
          return prev + 1;
        }
        return prev; // 마지막 단계에서 대기
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-md mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
      {/* 펄스 애니메이션이 적용된 AI 브레인 구체 */}
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-xl w-24 h-24 -left-2 -top-2 animate-pulse"></div>
        <div className="relative w-20 h-20 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200 animate-bounce">
          <Brain className="w-10 h-10 animate-pulse" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold shadow border border-white">
          AI
        </div>
      </div>

      {/* 로딩 텍스트 */}
      <h3 className="text-xl font-bold text-slate-800 mb-2">수업설계안 생성 중</h3>
      <p className="text-slate-500 text-sm mb-10 max-w-xs">
        공교육 맞춤형 고품질 설계안 작성을 위해 잠시만 대기해 주세요 (약 10~20초 소요).
      </p>

      {/* 단계별 체크리스트 목록 */}
      <div className="w-full bg-white rounded-2xl border border-slate-100 p-6 shadow-sm text-left space-y-4">
        {LOADING_STEPS.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isActive = idx === currentStepIndex;
          const isPending = idx > currentStepIndex;

          return (
            <div 
              key={idx} 
              className={`flex items-center gap-3 transition-opacity duration-300 ${
                isPending ? 'opacity-35' : 'opacity-100'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                isDone 
                  ? 'bg-emerald-50 text-emerald-600' 
                  : isActive 
                    ? 'bg-indigo-50 text-indigo-600 animate-pulse ring-2 ring-indigo-100' 
                    : 'bg-slate-100 text-slate-400'
              }`}>
                {isDone ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <span className="text-xs font-bold">{idx + 1}</span>
                )}
              </div>
              <span className={`text-sm font-semibold transition-all ${
                isActive ? 'text-indigo-600 font-bold' : isDone ? 'text-slate-700' : 'text-slate-400'
              }`}>
                {step.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
