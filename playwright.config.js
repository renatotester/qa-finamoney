// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');

// Gera os testes a partir dos arquivos .feature (Gherkin em português).
const testDirBdd = defineBddConfig({
  features: 'features/*.feature',
  steps: 'steps/*.js',
  language: 'pt',
});

const CI = !!process.env.CI;
// WebKit (motor do Safari) roda no CI (Linux). No Windows deste computador o
// Smart App Control bloqueia o executável do WebKit, então ele é opcional localmente.
const comWebkit = CI || process.env.WEBKIT === '1';
// Prints de referência são gerados no Linux do CI; localmente só rodam com VISUAL=1.
const comVisual = CI || process.env.VISUAL === '1';

module.exports = defineConfig({
  timeout: 30_000,
  fullyParallel: true,
  retries: CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://renatotester.github.io/finamoney/',
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  snapshotPathTemplate: '{testDir}/__prints__/{arg}-{projectName}{ext}',
  projects: [
    { name: 'chromium', testDir: testDirBdd, use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', testDir: testDirBdd, use: { ...devices['Desktop Firefox'] } },
    ...(comWebkit ? [{ name: 'webkit', testDir: testDirBdd, use: { ...devices['Desktop Safari'] } }] : []),
    { name: 'celular', testDir: testDirBdd, grep: /@smoke/, use: { ...devices['Pixel 7'] } },
    ...(comVisual ? [
      { name: 'visual-desktop', testDir: './tests', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } },
      { name: 'visual-celular', testDir: './tests', use: { ...devices['Pixel 7'] } },
    ] : []),
  ],
});
