'use client';

import React, { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import InputForm from '@/components/InputForm';
import LoadingState from '@/components/LoadingState';
import ResultViewer from '@/components/ResultViewer';
import { LessonConditions, LessonPlan } from '@/types';
import { getDummyLessonPlan } from '@/utils/dummyData';
import { Sparkles, GraduationCap } from 'lucide-react';

type AppStep = 'intro' | 'form' | 'loading' | 'result';

export default function Home() {
  const [step, setStep] = useState<AppStep>('intro');
  const [conditions, setConditions] = useState<LessonConditions | null>(null);
  const [plan, setPlan] = useState<LessonPlan | null>(null);
  const [isFallback, setIsFallback] = useState(false);

  const handleStart = () => {
    setStep('form');
  };

  const handleFormSubmit = async (selectedConditions: LessonConditions) => {
    setConditions(selectedConditions);
    setStep('loading');
    setIsFallback(false);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedConditions),
      });

      if (!response.ok) {
        const errData = await response.json();
        // 키가 없거나 서버 에러인 경우 더미 폴백으로 전환
        console.warn('API 호출 실패 - 폴백 모드 작동:', errData);
        triggerFallback(selectedConditions);
        return;
      }

      const generatedPlan = (await response.json()) as LessonPlan;
      setPlan(generatedPlan);
      setStep('result');
    } catch (error) {
      console.error('API 통신 오류 - 폴백 모드 작동:', error);
      triggerFallback(selectedConditions);
    }
  };

  // OpenAI API 호출 실패 시 더미 데이터를 기반으로 폴백 렌더링
  const triggerFallback = (currentConditions: LessonConditions) => {
    const dummyPlan = getDummyLessonPlan(currentConditions);
    setPlan(dummyPlan);
    setIsFallback(true);
    // 살짝 지연을 주어 실제 로딩이 돌다가 더미가 노출되는 자연스러운 연출
    setTimeout(() => {
      setStep('result');
    }, 1500);
  };

  const handleReset = () => {
    setPlan(null);
    setIsFallback(false);
    setStep('form');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 글로벌 상단 헤더 */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100/80 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div 
            onClick={() => setStep('intro')} 
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shadow-indigo-100 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                EduAI <span className="font-medium text-slate-500 text-sm">수업설계</span>
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
            <span className="hidden sm:inline px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
              Ver 1.0.0
            </span>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-indigo-600 transition-colors flex items-center gap-1"
            >
              GitHub 저장소
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
            </a>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 바디 */}
      <main className="flex-grow bg-slate-50/50 py-6">
        {step === 'intro' && <HeroSection onStart={handleStart} />}
        {step === 'form' && (
          <InputForm 
            onSubmit={handleFormSubmit} 
            initialValues={conditions || undefined} 
          />
        )}
        {step === 'loading' && <LoadingState />}
        {step === 'result' && conditions && plan && (
          <ResultViewer
            conditions={conditions}
            plan={plan}
            onReset={handleReset}
            isFallback={isFallback}
          />
        )}
      </main>

      {/* 하단 푸터 */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4">
          <p>© 2026 EduAI Lesson Generator. All rights reserved.</p>
          <p className="mt-1">초·중·고 인공지능 교육의 실제 사례 중심 설계 솔루션</p>
        </div>
      </footer>
    </div>
  );
}
