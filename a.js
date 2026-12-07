import { pbkdf2 } from 'node:crypto';
const start = Date.now();

for (let i = 1; i <= 5; i++) {
  // хеширование пароля идёт в thread pool
  pbkdf2('secret', 'salt', 300_000, 64, 'sha512', () => {
    console.log(`hash ${i}: ${Date.now() - start} ms`);
  });
}