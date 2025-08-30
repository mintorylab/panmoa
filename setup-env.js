#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🏛️ 판례모아 환경변수 설정 도구\n');

const questions = [
  {
    key: 'NEXT_PUBLIC_SUPABASE_URL',
    question: 'Supabase Project URL을 입력하세요 (예: https://your-project.supabase.co): ',
    validate: (value) => value.startsWith('https://') && value.includes('.supabase.co')
  },
  {
    key: 'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    question: 'Supabase Anon Key를 입력하세요 (eyJ로 시작): ',
    validate: (value) => value.startsWith('eyJ') && value.length > 100
  },
  {
    key: 'SUPABASE_SERVICE_ROLE_KEY',
    question: 'Supabase Service Role Key를 입력하세요 (eyJ로 시작): ',
    validate: (value) => value.startsWith('eyJ') && value.length > 100
  },
  {
    key: 'OPENAI_API_KEY',
    question: 'OpenAI API Key를 입력하세요 (선택사항, sk-로 시작 또는 빈 값): ',
    validate: (value) => !value || value.startsWith('sk-'),
    optional: true
  }
];

async function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question.question, (answer) => {
      if (!answer.trim() && question.optional) {
        resolve('');
        return;
      }
      
      if (!question.validate(answer.trim())) {
        console.log('❌ 올바른 형식이 아닙니다. 다시 입력해주세요.\n');
        askQuestion(question).then(resolve);
        return;
      }
      
      resolve(answer.trim());
    });
  });
}

async function main() {
  const envVars = {};
  
  console.log('Supabase 대시보드(https://supabase.com)에서 프로젝트 정보를 확인하세요.\n');
  console.log('Settings → API 페이지에서 다음 정보들을 찾을 수 있습니다:\n');
  
  for (const question of questions) {
    const answer = await askQuestion(question);
    if (answer) {
      envVars[question.key] = answer;
    }
  }
  
  // .env.local 파일 생성
  const envContent = Object.entries(envVars)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');
  
  const envPath = path.join(__dirname, 'frontend', '.env.local');
  
  try {
    // 디렉토리 확인
    const frontendDir = path.join(__dirname, 'frontend');
    if (!fs.existsSync(frontendDir)) {
      console.log('❌ frontend 디렉토리를 찾을 수 없습니다.');
      process.exit(1);
    }
    
    // 파일 작성
    fs.writeFileSync(envPath, envContent);
    
    console.log('\n✅ 환경변수 설정 완료!');
    console.log(`📁 파일 위치: ${envPath}`);
    console.log('\n📋 설정된 환경변수:');
    Object.keys(envVars).forEach(key => {
      const value = envVars[key];
      const maskedValue = key.includes('KEY') ? 
        `${value.substring(0, 10)}...${value.substring(value.length - 10)}` : 
        value;
      console.log(`   ${key}: ${maskedValue}`);
    });
    
    console.log('\n🚀 다음 단계:');
    console.log('1. Supabase 대시보드에서 데이터베이스 스키마를 설정하세요');
    console.log('2. SUPABASE_SETUP_GUIDE.md 파일을 참고하세요');
    console.log('3. cd frontend && npm run dev 명령으로 개발 서버를 시작하세요\n');
    
  } catch (error) {
    console.log('❌ 파일 작성 중 오류가 발생했습니다:', error.message);
  }
  
  rl.close();
}

main().catch(console.error);

