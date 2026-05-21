import React, { useState } from 'react';
import { 
  SchoolLevel, Grade, Subject, Topic, TotalPeriods, 
  StudentLevel, Tool, TeachingMethod, CaseField, CaseApplication, 
  LessonConditions 
} from '../types';
import { ArrowLeft, ArrowRight, Sparkles, BookOpen, Settings, Share2, HelpCircle } from 'lucide-react';

interface InputFormProps {
  onSubmit: (conditions: LessonConditions) => void;
  initialValues?: LessonConditions;
}

const SCHOOL_LEVELS: SchoolLevel[] = ['초등학교', '중학교', '고등학교', '직업계고', '특수학교', '기타'];
const GRADES: Grade[] = ['초1~초3', '초4~초6', '중1~중3', '고1~고3', '교사 연수', '기타'];
const SUBJECTS: Subject[] = ['정보', '인공지능', '기술·가정', '진로', '창의적 체험활동', '융합 수업', '기타'];
const TOPICS: Topic[] = [
  '생성형 AI 이해', 'AI 윤리', '데이터 분석', '이미지 인식', 
  '텍스트 분류', '머신러닝 기초', 'AI와 진로', 'AI 프로젝트', '기타'
];
const TOTAL_PERIODS: TotalPeriods[] = ['1차시', '2차시', '4차시', '6차시', '8차시', '10차시 이상'];
const STUDENT_LEVELS: StudentLevel[] = ['AI 경험 없음', '기초 수준', '보통 수준', '심화 수준'];
const TOOLS: Tool[] = ['생성형 AI', 'AI 코디니', 'AIDU', 'Orange3', 'Python', '엔트리', '스크래치', '도구 미정'];
const TEACHING_METHODS: TeachingMethod[] = [
  '강의 중심', '실습 중심', '토론 중심', '프로젝트 중심', 'PBL', '모둠 활동 중심'
];
const CASE_FIELDS: CaseField[] = [
  '생활 속 AI', '학교생활', '진로·직업', '산업 현장', 
  '공공·사회 문제', '환경·안전', '의료·복지', '미디어·콘텐츠', '기타'
];
const CASE_APPLICATIONS: CaseApplication[] = ['도입 사례', '실습 데이터 사례', '토론 사례', '프로젝트 주제', '평가 과제'];

export default function InputForm({ onSubmit, initialValues }: InputFormProps) {
  const [step, setStep] = useState(1);
  const [conditions, setConditions] = useState<LessonConditions>(
    initialValues || {
      schoolLevel: '초등학교',
      grade: '초4~초6',
      subject: '정보',
      topic: '생성형 AI 이해',
      totalPeriods: '2차시',
      studentLevel: '기초 수준',
      tool: '생성형 AI',
      teachingMethod: '실습 중심',
      caseField: '생활 속 AI',
      caseApplication: '도입 사례',
      customText: '',
    }
  );

  const updateField = (key: keyof LessonConditions, value: any) => {
    setConditions((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const nextStep = () => {
    if (step < 3) setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(conditions);
  };

  // '기타'가 선택되었는지 판별하는 헬퍼
  const isCustomInputNeeded = 
    conditions.schoolLevel === '기타' || 
    conditions.grade === '기타' || 
    conditions.subject === '기타' || 
    conditions.topic === '기타' || 
    conditions.caseField === '기타';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 폼 카드 컨테이너 */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden transition-all duration-300">
        
        {/* 헤더 & 프로그레스 바 */}
        <div className="bg-slate-900 text-white p-8 relative">
          <div className="absolute right-8 top-8 opacity-10">
            <Sparkles className="w-24 h-24 text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-400" />
            수업 조건 설정 마법사
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            학급 및 교육 목적에 맞춰 인공지능이 최적의 사례 기반 수업을 설계할 수 있도록 입력해 주세요.
          </p>

          {/* 프로그레스 인디케이터 */}
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between text-xs font-semibold">
              <span className={`px-2.5 py-1 rounded-full ${step >= 1 ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                1단계: 기본 대상 설정
              </span>
              <span className={`px-2.5 py-1 rounded-full ${step >= 2 ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                2단계: 교육 환경 설정
              </span>
              <span className={`px-2.5 py-1 rounded-full ${step >= 3 ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                3단계: 사례 및 맞춤 설정
              </span>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-800">
              <div 
                style={{ width: `${(step / 3) * 100}%` }}
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500 transition-all duration-500"
              ></div>
            </div>
          </div>
        </div>

        {/* 폼 본문 */}
        <form onSubmit={handleSubmit} className="p-8">
          
          {/* STEP 1: 기본 대상 설정 */}
          {step === 1 && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-bold">1</span>
                  학교급 및 학년 설정
                </h3>
                <p className="text-slate-500 text-xs mt-1">수업 대상 학생들의 적절한 인지 발달 단계 정보를 반영합니다.</p>
              </div>

              {/* 학교급 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">학교급</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {SCHOOL_LEVELS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => updateField('schoolLevel', level)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        conditions.schoolLevel === level 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* 학년 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">학년</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {GRADES.map((grade) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => updateField('grade', grade)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        conditions.grade === grade 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {grade}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4 pt-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-bold">2</span>
                  교과 및 세부 수업 주제
                </h3>
                <p className="text-slate-500 text-xs mt-1">교육과정과 매칭될 수 있는 정규 교과목 및 핵심 주제입니다.</p>
              </div>

              {/* 교과 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">교과</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
                  {SUBJECTS.map((subject) => (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => updateField('subject', subject)}
                      className={`py-3 px-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        conditions.subject === subject 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {subject}
                    </button>
                  ))}
                </div>
              </div>

              {/* 수업 주제 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">수업 주제</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => updateField('topic', topic)}
                      className={`py-3 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-left flex items-center justify-between ${
                        conditions.topic === topic 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      <span>{topic}</span>
                      <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        conditions.topic === topic ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                      }`}>
                        {conditions.topic === topic && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: 교육 환경 설정 */}
          {step === 2 && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-indigo-500" />
                  차시 및 학생 수준 설정
                </h3>
                <p className="text-slate-500 text-xs mt-1">수업 진행 기간과 학생들의 현수준에 최적화된 학습 계획을 수립합니다.</p>
              </div>

              {/* 총 차시 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">총 차시</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {TOTAL_PERIODS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => updateField('totalPeriods', p)}
                      className={`py-3.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        conditions.totalPeriods === p 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* 학생 수준 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">학생 수준</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {STUDENT_LEVELS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => updateField('studentLevel', level)}
                      className={`py-3.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        conditions.studentLevel === level 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4 pt-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-indigo-500" />
                  활용 도구 및 주 수업 방식
                </h3>
                <p className="text-slate-500 text-xs mt-1">교육과정에 적용할 핵심 도구와 교수학습 모델을 정의합니다.</p>
              </div>

              {/* 활용 도구 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">활용 도구</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {TOOLS.map((tool) => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => updateField('tool', tool)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        conditions.tool === tool 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* 수업 방식 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">수업 방식</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TEACHING_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => updateField('teachingMethod', method)}
                      className={`py-3.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-left flex items-center justify-between ${
                        conditions.teachingMethod === method 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-50' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      <span>{method}</span>
                      <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        conditions.teachingMethod === method ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                      }`}>
                        {conditions.teachingMethod === method && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: 사례 및 맞춤 설정 */}
          {step === 3 && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-indigo-500" />
                  실제 사례 도출 기준
                </h3>
                <p className="text-slate-500 text-xs mt-1">학생들이 가장 몰입할 수 있는 실제 사례 분야와 적용 형식을 선택합니다.</p>
              </div>

              {/* 사례 분야 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">사례 분야</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CASE_FIELDS.map((field) => (
                    <button
                      key={field}
                      type="button"
                      onClick={() => updateField('caseField', field)}
                      className={`py-3 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-left flex items-center justify-between ${
                        conditions.caseField === field 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      <span>{field}</span>
                      <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        conditions.caseField === field ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
                      }`}>
                        {conditions.caseField === field && <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 사례 적용 방식 선택 */}
              <div>
                <label className="block text-slate-700 font-semibold mb-3 text-sm">사례 적용 방식</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {CASE_APPLICATIONS.map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => updateField('caseApplication', app)}
                      className={`py-3.5 px-1 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        conditions.caseApplication === app 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
              </div>

              {/* 기타 선택 또는 맞춤형 가이드 내용 직접 작성(옵션) */}
              {isCustomInputNeeded && (
                <div className="pt-4 border-t border-slate-100">
                  <label className="block text-slate-700 font-semibold mb-2 text-sm flex items-center gap-1.5">
                    기타 상세 세부 사양 입력 (선택)
                  </label>
                  <textarea
                    rows={3}
                    value={conditions.customText || ''}
                    onChange={(e) => updateField('customText', e.target.value)}
                    placeholder="예: 초등학교 5학년 창체 수업에 쓸 만한 학교 안전 지킴이 인공지능을 엔트리로 실습하는 상황입니다. 혹은 추가 요청 사항을 자유롭게 적어주세요."
                    className="w-full rounded-xl border border-slate-200 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-400 bg-slate-50"
                  />
                </div>
              )}
            </div>
          )}

          {/* 하단 버튼 컨트롤 */}
          <div className="flex justify-between items-center pt-8 border-t border-slate-100 mt-8">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center gap-2 py-3 px-5 border border-slate-200 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                이전 단계
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-2 py-3 px-6 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 active:scale-95 transition-all cursor-pointer ml-auto"
              >
                다음 단계
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 py-3 px-8 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-indigo-700 hover:shadow-indigo-100 active:scale-95 transition-all cursor-pointer ml-auto group"
              >
                수업설계안 생성하기
                <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
