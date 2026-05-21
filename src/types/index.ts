export type SchoolLevel = '초등학교' | '중학교' | '고등학교' | '직업계고' | '특수학교' | '기타';

export type Grade = 
  | '초1~초3' 
  | '초4~초6' 
  | '중1~중3' 
  | '고1~고3' 
  | '교사 연수' 
  | '기타';

export type Subject = 
  | '정보' 
  | '인공지능' 
  | '기술·가정' 
  | '진로' 
  | '창의적 체험활동' 
  | '융합 수업' 
  | '기타';

export type Topic = 
  | '생성형 AI 이해' 
  | 'AI 윤리' 
  | '데이터 분석' 
  | '이미지 인식' 
  | '텍스트 분류' 
  | '머신러닝 기초' 
  | 'AI와 진로' 
  | 'AI 프로젝트' 
  | '기타';

export type TotalPeriods = 
  | '1차시' 
  | '2차시' 
  | '4차시' 
  | '6차시' 
  | '8차시' 
  | '10차시 이상';

export type StudentLevel = 'AI 경험 없음' | '기초 수준' | '보통 수준' | '심화 수준';

export type Tool = 
  | '생성형 AI' 
  | 'AI 코디니' 
  | 'AIDU' 
  | 'Orange3' 
  | 'Python' 
  | '엔트리' 
  | '스크래치' 
  | '도구 미정';

export type TeachingMethod = 
  | '강의 중심' 
  | '실습 중심' 
  | '토론 중심' 
  | '프로젝트 중심' 
  | 'PBL' 
  | '모둠 활동 중심';

export type CaseField = 
  | '생활 속 AI' 
  | '학교생활' 
  | '진로·직업' 
  | '산업 현장' 
  | '공공·사회 문제' 
  | '환경·안전' 
  | '의료·복지' 
  | '미디어·콘텐츠' 
  | '기타';

export type CaseApplication = 
  | '도입 사례' 
  | '실습 데이터 사례' 
  | '토론 사례' 
  | '프로젝트 주제' 
  | '평가 과제';

export interface LessonConditions {
  schoolLevel: SchoolLevel;
  grade: Grade;
  subject: Subject;
  topic: Topic;
  totalPeriods: TotalPeriods;
  studentLevel: StudentLevel;
  tool: Tool;
  teachingMethod: TeachingMethod;
  caseField: CaseField;
  caseApplication: CaseApplication;
  customText?: string; // 기타 입력 시 추가 정보를 담을 필드
}

export interface LessonPlanPeriodFlow {
  period: string;
  title: string;
  activities: string[];
  caseIncluded: boolean;
  caseDescription: string;
}

export interface RubricItem {
  criteria: string;
  high: string;
  medium: string;
  low: string;
}

export interface LessonPlan {
  overview: string;             // 수업 개요
  objectives: string[];         // 학습 목표
  flow: LessonPlanPeriodFlow[]; // 차시별 수업 흐름
  caseActivity: string;         // 실제 사례 기반 활동
  projectActivity: string;      // 프로젝트 활동
  worksheetDraft: string;       // 학생 활동지 초안
  teacherTips: string;          // 교사용 지도 포인트
  evaluationMethod: string;     // 평가 방법
  rubric: RubricItem[];         // 수행평가 루브릭
  reflectionQuestions: string[];// 수업 후 성찰 질문
}
