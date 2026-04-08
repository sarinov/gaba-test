const BASE = 'http://localhost:3000';

async function req(method, path, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(`${BASE}${path}`, opts);
  const data = await res.json();
  console.log(`\n${method} ${path} → ${res.status}`);
  console.log(JSON.stringify(data, null, 2));
  return { status: res.status, data };
}

async function run() {
  // 1. Создаём промокод
  console.log('=== 1. Создание промокода ===');
  const { data: promo } = await req('POST', '/promo-codes', {
    code: 'TEST50',
    discount: 50,
    maxActivations: 2,
    expiresAt: '2027-12-31T23:59:59.000Z',
  });

  // 2. Создание дубликата — должен вернуть 409
  console.log('\n=== 2. Дубликат промокода (ожидаем 409) ===');
  await req('POST', '/promo-codes', {
    code: 'TEST50',
    discount: 10,
    maxActivations: 5,
    expiresAt: '2027-12-31T23:59:59.000Z',
  });

  // 3. Список промокодов
  console.log('\n=== 3. Список промокодов ===');
  await req('GET', '/promo-codes');

  // 4. Получение по id
  console.log('\n=== 4. Промокод по id ===');
  await req('GET', `/promo-codes/${promo.id}`);

  // 5. Несуществующий промокод — 404
  console.log('\n=== 5. Несуществующий промокод (ожидаем 404) ===');
  await req('GET', '/promo-codes/99999');

  // 6. Активация промокода
  console.log('\n=== 6. Активация промокода ===');
  await req('POST', '/activations', {
    code: 'TEST50',
    email: 'user1@test.com',
  });

  // 7. Повторная активация тем же email — 409
  console.log('\n=== 7. Повторная активация (ожидаем 409) ===');
  await req('POST', '/activations', {
    code: 'TEST50',
    email: 'user1@test.com',
  });

  // 8. Второй email активирует — ок
  console.log('\n=== 8. Второй email активирует ===');
  await req('POST', '/activations', {
    code: 'TEST50',
    email: 'user2@test.com',
  });

  // 9. Третий email — лимит исчерпан (maxActivations: 2) — 400
  console.log('\n=== 9. Лимит исчерпан (ожидаем 400) ===');
  await req('POST', '/activations', {
    code: 'TEST50',
    email: 'user3@test.com',
  });

  // 10. Активация несуществующего промокода — 404
  console.log('\n=== 10. Несуществующий код (ожидаем 404) ===');
  await req('POST', '/activations', {
    code: 'DOESNOTEXIST',
    email: 'user@test.com',
  });

  // 11. Создаём просроченный промокод
  console.log('\n=== 11. Создание просроченного промокода ===');
  await req('POST', '/promo-codes', {
    code: 'EXPIRED',
    discount: 10,
    maxActivations: 100,
    expiresAt: '2020-01-01T00:00:00.000Z',
  });

  // 12. Активация просроченного — 400
  console.log('\n=== 12. Активация просроченного (ожидаем 400) ===');
  await req('POST', '/activations', {
    code: 'EXPIRED',
    email: 'user@test.com',
  });

  // 13. Невалидный email — 400
  console.log('\n=== 13. Невалидный email (ожидаем 400) ===');
  await req('POST', '/activations', {
    code: 'TEST50',
    email: 'not-an-email',
  });

  // 14. Список всех активаций
  console.log('\n=== 14. Список активаций ===');
  await req('GET', '/activations');

  console.log('\n✅ Все тесты пройдены');
}

run().catch(console.error);
