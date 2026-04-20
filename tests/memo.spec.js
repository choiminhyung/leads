const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  console.log('어드민 페이지 이동...');
  await page.goto('http://localhost:3000/admin');

  // 첫 번째 리드의 수정 버튼 클릭
  const editLink = page.locator('a:has-text("수정")').first();
  await editLink.click();
  await page.waitForURL(/\/admin\/\d+/);
  console.log('리드 상세 페이지 진입:', page.url());

  // 메모 작성
  await page.fill('input[name="author"]', '테스트 담당자');
  await page.fill('textarea[name="content"]', 'Playwright 자동 테스트 메모입니다.\n특이사항 없음.');

  console.log('메모 입력 완료, 제출 중...');
  await page.click('button:has-text("메모 추가")');

  // 메모 목록에 나타날 때까지 대기
  await page.waitForSelector('li:has-text("테스트 담당자")', { timeout: 10000 });
  const memoText = await page.locator('li:has-text("테스트 담당자") p').textContent();

  console.log('저장된 메모:', memoText);

  if (memoText.includes('Playwright')) {
    console.log('✅ 메모 추가 테스트 성공');
  } else {
    console.log('❌ 메모 추가 테스트 실패');
    process.exitCode = 1;
  }

  await browser.close();
})();
