const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  console.log('페이지 이동 중...');
  await page.goto('http://localhost:3000');

  // 폼 입력
  await page.fill('input[name="name"]', '플레이라이트 테스트');
  await page.fill('input[name="email"]', 'playwright@test.com');
  await page.fill('input[name="phone"]', '010-9999-8888');

  console.log('폼 입력 완료, 제출 중...');
  await page.click('button[type="submit"]');

  // 결과 메시지 대기
  const msg = await page.waitForSelector('p.text-sm.font-medium', { timeout: 10000 });
  const text = await msg.textContent();

  console.log('결과:', text);

  if (text.includes('접수')) {
    console.log('✅ 테스트 성공');
  } else {
    console.log('❌ 테스트 실패');
    process.exitCode = 1;
  }

  await browser.close();
})();
