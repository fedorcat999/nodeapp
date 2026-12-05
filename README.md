# Node.js Docker + GitHub Actions (CI/CD) on AWS EC2

Проєкт демонструє контейнеризацію Node.js-застосунку за допомогою Docker, автоматичну збірку та публікацію образу з тегом короткого хешу коміту в Docker Hub через GitHub Actions, а також деплой на віртуальну машину AWS EC2.

## Структура проєкту

- `server.js` — HTTP-сервер на Express (`/` та `/health`) на порту `5000`.
- `package.json` — залежності та скрипти запуску.
- `Dockerfile` — збірка образу на базі офіційного `node:lts` з кешуванням `package*.json`.
- `.dockerignore` — виключення `node_modules`, `.env` та службових файлів із контексту збірки.
- `.github/workflows/deploy.yml` — CI/CD пайплайн збірки, пушу в Docker Hub та деплою на EC2.

## Локальний запуск і збірка образу

```bash
npm install
npm start
