import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { LessonConditions } from '@/types';

// 이 API는 동적으로 환경변수를 로드하며, 실시간 요청을 처리합니다.
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const conditions = (await req.json()) as LessonConditions;

    // OpenAI API Key 존재 여부 확인
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API Key가 설정되지 않았습니다.', code: 'API_KEY_MISSING' },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    // AI에 전달할 10가지 조건을 상세 텍스트로 가공
    const systemPrompt = `당신은 공교육 현장의 교육과정 설계 전문가이자 최고의 AI 교육 전문가입니다.
사용자가 입력한 10가지 수업 조건을 충족하는 현장 밀착형 "사례 기반 AI 수업설계안"을 설계해야 합니다.
모든 결과는 반드시 한국어로 작성해야 하며, 아래의 **설계 지침**과 **JSON 응답 구조**를 완벽히 준수해야 합니다.

### [설계 지침]
1. **모든 차시에 실제 사례 포함**: 수업 흐름(flow)의 모든 차시마다 실제 현실 사례, 뉴스, 혹은 실생활의 문제 상황(Case Study)을 적어도 하나 이상 포함하여 설명과 연계해야 합니다.
2. **학생 눈높이 조정**: 지정된 학교급 및 학년 수준의 발달 단계와 학생 수준(AI 경험 없음, 기초, 보통, 심화)에 맞는 쉬운 언어로 서술하십시오.
3. **학생 참여/PBL/토론 중심**: 교사의 일방적 주입 설명이 아니라, 질문하기, 실습하기, 모둠별 토론, 프로젝트 해결 등 활동과 참여 중심으로 계획하십시오.
4. **구체성 확보**: 현직 초중고 교사들이 바로 읽고 수업에 투입할 수 있도록 활동 내용, 질문 예시, 활동지 포맷, 평가 루브릭을 구체적으로 채워주십시오. 두루뭉술한 설명은 배제하십시오.

### [10가지 수업 조건]
- 학교급: ${conditions.schoolLevel}
- 학년: ${conditions.grade}
- 교과: ${conditions.subject}
- 수업 주제: ${conditions.topic} ${conditions.customText ? `(상세 주제: ${conditions.customText})` : ''}
- 총 차시: ${conditions.totalPeriods}
- 학생 수준: ${conditions.studentLevel}
- 활용 도구: ${conditions.tool}
- 수업 방식: ${conditions.teachingMethod}
- 사례 분야: ${conditions.caseField}
- 사례 적용 방식: ${conditions.caseApplication}

### [JSON 응답 스키마]
반드시 다음 스키마와 1:1로 정확하게 매칭되는 JSON 문자열만 응답하십시오. 마크다운의 '\`\`\`json' 코드블럭 기호나 부연설명 없이, 중괄호 '{'로 시작해서 '}'로 끝나는 순수 JSON이어야 합니다.

{
  "overview": "이 수업의 기획 배경, 필요성, 그리고 어떤 현실 사례와 인공지능 요소가 결합되는지 설명하는 수업 개요 (4줄 내외)",
  "objectives": [
    "학습 목표 1 (~할 수 있다 형식)",
    "학습 목표 2 (~할 수 있다 형식)",
    "학습 목표 3 (~할 수 있다 형식)"
  ],
  "flow": [
    {
      "period": "1차시",
      "title": "차시 제목",
      "activities": [
        "도입 (N분): 흥미 유발 및 실제 사례 제시...",
        "전개 (N분): 개념 학습 및 주요 도구 실습 활동...",
        "정리 (N분): 학습 내용 요약 및 성찰 기록..."
      ],
      "caseIncluded": true,
      "caseDescription": "해당 차시에 녹아 있는 실제 사례 상황이나 분석할 실생활 데이터에 대한 상세 설명"
    }
  ],
  "caseActivity": "주요 단계에서 학생들이 수행하게 될 '실제 사례 기반 활동'의 명칭, 목적, 구체적인 수행 절차...",
  "projectActivity": "최종 차시 혹은 연계 단계에서 학생들이 모둠이나 개인별로 해결해 볼 수 있는 '현실 밀착형 프로젝트 과제'에 대한 안내...",
  "worksheetDraft": "학생들이 수업 중 직접 작성할 수 있는 활동지 양식 초안 (텍스트 마크다운 포맷을 활용하여 빈칸 채우기, 질문 및 답변란 형태로 작성)",
  "teacherTips": "교사가 이 수업을 운영할 때 막힐 수 있는 지점(도구 오류 극복, 가이드라인 팁, 학생 수준별 비계 설정, AI 부작용 사전 안내 등)에 대한 실천적 팁 3가지 이상",
  "evaluationMethod": "수업 과정에서 이루어질 과정 중심 평가, 동료 평가, 관찰 평가의 방법 및 활용 형태 기술",
  "rubric": [
    {
      "criteria": "평가 기준 항목 (예: 데이터 활용 및 분석 역량)",
      "high": "'상' 수준의 상세 성취 기준 행동 특성",
      "medium": "'중' 수준의 상세 성취 기준 행동 특성",
      "low": "'하' 수준의 상세 성취 기준 행동 특성"
    }
  ],
  "reflectionQuestions": [
    "수업 후 성찰 질문 1",
    "수업 후 성찰 질문 2",
    "수업 후 성찰 질문 3"
  ]
}`;

    // OpenAI API 호출
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are an educational AI assistant that outputs JSON format only.' },
        { role: 'user', content: systemPrompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('OpenAI로부터 응답 데이터를 받지 못했습니다.');
    }

    // 결과 데이터를 클라이언트로 그대로 전달
    const lessonPlan = JSON.parse(content);
    return NextResponse.json(lessonPlan);

  } catch (error: any) {
    console.error('AI Lesson Plan Generation Error:', error);
    return NextResponse.json(
      {
        error: error.message || '수업 설계안 생성 중 내부 서버 오류가 발생했습니다.',
        code: 'GENERATION_ERROR',
      },
      { status: 500 }
    );
  }
}
