Running the UI smoke tests (Playwright)

Prerequisites:
- Node.js 18+ installed

Install:

```bash
npm install
npx playwright install
Running the UI smoke tests (Playwright)

Prerequisites:

- Node.js 18+ installed

Install:

```bash
npm install
npx playwright install
```

Run tests (headed):

```bash
npm run test:ui
```

Run tests (headless):

```bash
npm run test:ui:headless
```

The tests expect the app to be served from [http://127.0.0.1:5500/](http://127.0.0.1:5500/) (for example using VS Code Live Server or any simple static server).

