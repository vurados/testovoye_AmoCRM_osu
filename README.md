# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# osu-like мини-игра с таблицей рекордов

Этот проект представляет собой мини-игру чем-то схожую с osu!, реализованную с использованием React, TypeScript и Vite. Игрок должен кликать по кружкам, которые появляются на экране через случайные интервалы времени. За каждый клик начисляются очки, которые сохраняются в таблице рекордов.

## Стек технологий

- **React** — библиотека для построения пользовательского интерфейса.
- **TypeScript** — язык программирования, расширяющий JavaScript статической типизацией.
- **Vite** — среда разработки и сборки, обеспечивающая быструю перезагрузку и поддержку модулей.
- **Jest** и **React Testing Library** — инструменты для тестирования компонентов и логики приложения.

## Установка и запуск

1. Клонируйте репозиторий:

   ```bash
   git clone https://github.com/vurados/testovoye_AmoCRM_osu.git
   ```

2. Перейдите в директорию проекта:

   ```bash
   cd testovoye_AmoCRM_osu
   ```

3. Установите зависимости:

   ```bash
   npm install
   ```

4. Запустите приложение:

   ```bash
   npm run dev
   ```

Приложение будет доступно по адресу http://localhost:5173.

# Тестирование

Тесты написаны с использованием Jest.

Для запуска тестов используйте команду:

```bash
npm run test
```
