'use client';

import React, { useState, useRef } from 'react';
import { LessonConditions, LessonPlan } from '../types';
import { 
  FileText, Copy, Check, Download, RotateCcw, Award, 
  MapPin, Clipboard, Info, MessageSquare, ListTodo, Layers, ArrowUpRight
} from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import confetti from 'canvas-confetti';

interface ResultViewerProps {
  conditions: LessonConditions;
  plan: LessonPlan;
  onReset: () => void;
  isFallback: boolean;
}

export default function ResultViewer({ conditions, plan, onReset, isFallback }: ResultViewerProps) {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [isPdfGenerating, setIsPdfGenerating] = useState(false);
  const printAreaRef = useRef<HTMLDivElement>(null);

  // 축하 효과 트리거 (한 번 로드될 때 작동하도록 하기 위해 useEffect 혹은 생성 시에 실행시킬 수 있음)
  React.useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  const handleCopy = async (sectionName: string, textToCopy: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedSection(sectionName);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('클립보드 복사 실패:', err);
    }
  };

  const handleDownloadPdf = async () => {
    if (!printAreaRef.current) return;
    setIsPdfGenerating(true);

    try {
      const element = printAreaRef.current;
      
      // 임시로 인쇄 최적화 스타일링 추가
      element.classList.add('pdf-print-mode');

      // html2canvas 옵션 설정 (스케일을 높여 텍스트가 깨지지 않게 방지)
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      element.classList.remove('pdf-print-mode');

      const imgData = canvas.toDataURL('image/png');
      
      // A4 용지 규격 기준 설정 (mm 단위)
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      const doc = new jsPDF('p', 'mm', 'a4');
      let position = 0;

      // 첫 페이지 생성
      doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // 이미지 높이가 페이지 크기를 넘어서는 경우 여러 페이지에 걸쳐 추가
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        doc.addPage();
        doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const fileName = `[수업설계]_${conditions.schoolLevel}_${conditions.subject}_${conditions.topic.replace(/\s+/g, '_')}.pdf`;
      doc.save(fileName);
    } catch (error) {
      console.error('PDF 다운로드 중 에러 발생:', error);
      alert('PDF 파일 생성 중 오류가 발생했습니다. 브라우저 인쇄(Ctrl+P)를 활용해 PDF 저장을 진행해 주세요.');
    } finally {
      setIsPdfGenerating(false);
    }
  };

  // 마크다운 형식으로 섹션별 전체 텍스트 추출 헬퍼 (클립보드 복사용)
  const getSectionText = (key: keyof LessonPlan | 'all') => {
    if (key === 'all') {
      return `[수업 설계안] ${conditions.schoolLevel} ${conditions.grade} - ${conditions.subject} (${conditions.topic})
설계 조건: ${conditions.totalPeriods} / ${conditions.studentLevel} / 도구: ${conditions.tool} / 방식: ${conditions.teachingMethod}

■ 1. 수업 개요
${plan.overview}

■ 2. 학습 목표
${plan.objectives.map((o, i) => `${i + 1}. ${o}`).join('\n')}

■ 3. 차시별 수업 흐름
${plan.flow.map((f) => `▶ ${f.period}: ${f.title}\n - 활동내용:\n${f.activities.map(a => `   * ${a}`).join('\n')}\n - 사례 연계: ${f.caseDescription}`).join('\n\n')}

■ 4. 실제 사례 기반 활동
${plan.caseActivity}

■ 5. 프로젝트 활동
${plan.projectActivity}

■ 6. 학생 활동지 초안
${plan.worksheetDraft}

■ 7. 교사용 지도 포인트
${plan.teacherTips}

■ 8. 평가 방법
${plan.evaluationMethod}

■ 9. 수행평가 루브릭
${plan.rubric.map(r => `- 평가 기준: ${r.criteria}\n  * 상: ${r.high}\n  * 중: ${r.medium}\n  * 하: ${r.low}`).join('\n')}

■ 10. 수업 후 성찰 질문
${plan.reflectionQuestions.map((q, i) => `- 질문 ${i + 1}: ${q}`).join('\n')}`;
    }

    const value = plan[key];
    if (Array.isArray(value)) {
      if (key === 'objectives' || key === 'reflectionQuestions') {
        return (value as string[]).map((v, i) => `${i + 1}. ${v}`).join('\n');
      }
      if (key === 'flow') {
        return (value as any[]).map((f) => `▶ ${f.period}: ${f.title}\n - 활동내용:\n${f.activities.map((a: string) => `   * ${a}`).join('\n')}\n - 사례 연계: ${f.caseDescription}`).join('\n\n');
      }
      if (key === 'rubric') {
        return (value as any[]).map(r => `- 평가 기준: ${r.criteria}\n  * 상: ${r.high}\n  * 중: ${r.medium}\n  * 하: ${r.low}`).join('\n');
      }
    }
    return String(value);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Fallback 경고 배지 */}
      {isFallback && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3 text-amber-800">
          <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="text-sm">
            <span className="font-bold">안내:</span> 현재 OpenAI API Key가 감지되지 않았거나 호출 오류가 발생하여 시스템에 내장된 
            <span className="font-bold"> 고품질 수업설계 예시(더미 데이터)</span>로 대체 표시합니다. API Key를 연동하면 입력 조건별로 실시간 생성이 가능합니다.
          </div>
        </div>
      )}

      {/* 액션 헤더 */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Award className="w-6 h-6 text-indigo-600" />
            AI 사례 기반 수업설계안 생성 완료
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {conditions.schoolLevel} • {conditions.grade} • {conditions.subject} • {conditions.topic} • {conditions.totalPeriods}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {/* 전체 복사 */}
          <button
            onClick={() => handleCopy('all', getSectionText('all'))}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            {copiedSection === 'all' ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                복사 완료
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                전체 복사
              </>
            )}
          </button>

          {/* PDF 다운로드 */}
          <button
            onClick={handleDownloadPdf}
            disabled={isPdfGenerating}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-indigo-100 transition-all cursor-pointer disabled:bg-indigo-400"
          >
            <Download className="w-4 h-4" />
            {isPdfGenerating ? 'PDF 변환 중...' : 'PDF 다운로드'}
          </button>

          {/* 다시 생성하기 */}
          <button
            onClick={onReset}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            다시 생성하기
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* 좌측 사이드바: 목차 바로가기 */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">교안 목차 바로가기</h3>
            <nav className="flex flex-col gap-1">
              {[
                { id: 'overview', name: '1. 수업 개요' },
                { id: 'objectives', name: '2. 학습 목표' },
                { id: 'flow', name: '3. 차시별 수업 흐름' },
                { id: 'caseActivity', name: '4. 실제 사례 활동' },
                { id: 'projectActivity', name: '5. 프로젝트 활동' },
                { id: 'worksheet', name: '6. 학생 활동지 초안' },
                { id: 'tips', name: '7. 교사용 지도 포인트' },
                { id: 'evaluation', name: '8. 평가 및 루브릭' },
                { id: 'reflection', name: '9. 수업 후 성찰 질문' },
              ].map((menu) => (
                <button
                  key={menu.id}
                  onClick={() => scrollToSection(menu.id)}
                  className="w-full text-left py-2 px-3 rounded-lg text-sm text-slate-600 hover:bg-indigo-50/50 hover:text-indigo-700 transition-colors font-medium flex justify-between items-center group cursor-pointer"
                >
                  {menu.name}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-indigo-500 transition-all" />
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-100">
              <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500 leading-relaxed">
                <span className="font-bold text-slate-700">인쇄 Tip:</span> PDF 레이아웃을 통해 A4 문서 사이즈로 깨짐 없이 인쇄할 수 있습니다.
              </div>
            </div>
          </div>
        </div>

        {/* 우측 교안 상세 영역 (PDF 캡쳐 영역) */}
        <div className="lg:col-span-3">
          <div 
            id="lesson-plan-print-area" 
            ref={printAreaRef}
            className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl space-y-12 text-slate-800 leading-relaxed"
          >
            {/* 타이틀 영역 */}
            <div className="border-b-4 border-indigo-600 pb-6">
              <span className="text-xs font-bold text-indigo-600 uppercase bg-indigo-50 px-2.5 py-1 rounded-md">
                사례 기반 AI 수업지도안
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3 leading-snug">
                {conditions.subject}과 수업 설계안: {conditions.topic}
              </h1>
              <p className="text-sm text-slate-500 mt-2">
                본 수업설계는 <strong>{conditions.schoolLevel}({conditions.grade})</strong> 학생들의 발달 단계를 타겟으로 하며, 
                핵심 수업 방식인 <strong>{conditions.teachingMethod}</strong>과 실제 활용 도구 <strong>{conditions.tool}</strong>을 결합하여 실생활 문제 해결력 위주로 기획되었습니다.
              </p>
            </div>

            {/* 1. 수업 개요 */}
            <section id="overview" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  1. 수업 개요
                </h3>
                <button
                  onClick={() => handleCopy('overview', getSectionText('overview'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'overview' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {plan.overview}
              </div>
            </section>

            {/* 2. 학습 목표 */}
            <section id="objectives" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  2. 학습 목표
                </h3>
                <button
                  onClick={() => handleCopy('objectives', getSectionText('objectives'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'objectives' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <ul className="grid gap-3">
                {plan.objectives.map((obj, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-700 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center text-xs shrink-0">
                      {i + 1}
                    </span>
                    <span className="font-medium mt-0.5 leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. 차시별 수업 흐름 */}
            <section id="flow" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-indigo-600" />
                  3. 차시별 수업 흐름 (PBL 기반)
                </h3>
                <button
                  onClick={() => handleCopy('flow', getSectionText('flow'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'flow' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="space-y-6 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                {plan.flow.map((step, idx) => (
                  <div key={idx} className="relative pl-12">
                    {/* 차시 인디케이터 배지 */}
                    <div className="absolute left-0 top-0.5 w-12 h-6 bg-slate-900 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {step.period}
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                      <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
                      
                      {/* 단계별 활동 내역 */}
                      <ul className="space-y-2 text-sm text-slate-600">
                        {step.activities.map((act, aIdx) => (
                          <li key={aIdx} className="list-disc list-inside marker:text-indigo-500 pl-1 leading-relaxed">
                            {act}
                          </li>
                        ))}
                      </ul>

                      {/* 차시 내 사례 포함 정보 */}
                      {step.caseIncluded && (
                        <div className="mt-3 p-3.5 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md inline-block mb-1.5">
                            사례 연계 ({conditions.caseField})
                          </span>
                          <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            {step.caseDescription}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. 실제 사례 기반 활동 */}
            <section id="caseActivity" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  4. 실제 사례 기반 활동
                </h3>
                <button
                  onClick={() => handleCopy('caseActivity', getSectionText('caseActivity'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'caseActivity' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {plan.caseActivity}
              </div>
            </section>

            {/* 5. 프로젝트 활동 */}
            <section id="projectActivity" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ListTodo className="w-5 h-5 text-indigo-600" />
                  5. 프로젝트 해결 과제 (PBL)
                </h3>
                <button
                  onClick={() => handleCopy('projectActivity', getSectionText('projectActivity'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'projectActivity' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {plan.projectActivity}
              </div>
            </section>

            {/* 6. 학생 활동지 초안 */}
            <section id="worksheet" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Clipboard className="w-5 h-5 text-indigo-600" />
                  6. 학생 활동지 초안
                </h3>
                <button
                  onClick={() => handleCopy('worksheetDraft', getSectionText('worksheetDraft'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'worksheetDraft' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl font-mono text-xs whitespace-pre-wrap leading-relaxed shadow-inner overflow-x-auto border border-slate-800">
                {plan.worksheetDraft}
              </div>
            </section>

            {/* 7. 교사용 지도 포인트 */}
            <section id="tips" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Info className="w-5 h-5 text-indigo-600" />
                  7. 교사용 지도 포인트 & 오도 극복
                </h3>
                <button
                  onClick={() => handleCopy('teacherTips', getSectionText('teacherTips'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'teacherTips' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="bg-amber-50/50 border border-amber-100/70 p-6 rounded-2xl text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {plan.teacherTips}
              </div>
            </section>

            {/* 8. 평가 방법 & 루브릭 */}
            <section id="evaluation" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  8. 평가 방법 & 수행평가 루브릭
                </h3>
                <button
                  onClick={() => {
                    const content = `${getSectionText('evaluationMethod')}\n\n[루브릭]\n${getSectionText('rubric')}`;
                    handleCopy('evaluation', content);
                  }}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'evaluation' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              
              {/* 평가 방식 설명 */}
              <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 text-sm text-slate-700 mb-6 leading-relaxed">
                {plan.evaluationMethod}
              </div>

              {/* 루브릭 표 */}
              <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
                <table className="min-w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-900 text-white text-xs font-bold">
                    <tr>
                      <th className="p-4 w-1/4">평가 요소</th>
                      <th className="p-4 w-1/4">상 (우수)</th>
                      <th className="p-4 w-1/4">중 (보통)</th>
                      <th className="p-4 w-1/4">하 (노력요함)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {plan.rubric.map((item, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 font-bold text-slate-950 bg-slate-50/30 border-r border-slate-100 text-[13px]">{item.criteria}</td>
                        <td className="p-4 border-r border-slate-100 leading-relaxed text-[12px]">{item.high}</td>
                        <td className="p-4 border-r border-slate-100 leading-relaxed text-[12px]">{item.medium}</td>
                        <td className="p-4 leading-relaxed text-[12px]">{item.low}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 9. 수업 후 성찰 질문 */}
            <section id="reflection" className="scroll-mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-indigo-600" />
                  9. 수업 후 성찰 질문 (교사/학생용)
                </h3>
                <button
                  onClick={() => handleCopy('reflectionQuestions', getSectionText('reflectionQuestions'))}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                  title="섹션 복사"
                >
                  {copiedSection === 'reflectionQuestions' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <ul className="space-y-3">
                {plan.reflectionQuestions.map((q, i) => (
                  <li key={i} className="p-4 bg-indigo-50/30 border border-indigo-100/50 rounded-xl text-sm font-semibold text-slate-700 flex gap-3">
                    <span className="text-indigo-600">Q{i + 1}.</span>
                    <span className="leading-relaxed">{q}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

      </div>
    </div>
  );
}
