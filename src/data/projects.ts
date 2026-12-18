/**
 * Case studies. Every fact below is taken from the project's own repository
 * (README, docs, source tree, commit history). Nothing is estimated or invented.
 * Measurements quoted come from the project's own logged benchmarks.
 */

export type FeatureStatus = 'shipped' | 'in-progress' | 'planned' | 'paused'

export interface ArchitectureLayer {
  label: string
  nodes: { name: string; note?: string }[]
}

export interface ProjectDemo {
  src: string // file in /public, relative path so it works under any base URL
  poster: string
  duration: string
  caption: string
  label?: string // header label, default "Product demo"
  portrait?: boolean // phone recording (tall frame)
}

export interface Project {
  slug: string
  code: string
  name: string
  kind: string
  period: string
  status: { label: string; tone: FeatureStatus }
  summary: string
  demo?: ProjectDemo
  extraDemos?: ProjectDemo[] // shown next to the main demo on the case study page only
  problem: string
  solution: string[]
  architecture: { layers: ArchitectureLayer[]; caption: string }
  stack: string[]
  features: { name: string; status: FeatureStatus }[]
  decisions: { title: string; why: string }[]
  challenges: { title: string; body: string }[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    slug: 'mangalens-ai',
    code: 'CF-01',
    name: 'MangaLens AI',
    kind: 'Chrome extension',
    period: '2026 — present',
    status: { label: 'Actively developed', tone: 'in-progress' },
    summary:
      'A Chrome extension that reads the text inside manga, manhwa and comic images, translates it with an LLM, erases the original lettering and redraws the translation inside each speech bubble.',
    demo: {
      src: './media/mangalens-demo.mp4',
      poster: './media/mangalens-demo-poster.jpg',
      duration: '1:15',
      caption:
        'Screen recording of the extension in its built-in PDF viewer: Japanese, Korean and Chinese pages translated in place. Test pages are drawn for the project; on-screen captions are in Vietnamese.',
    },
    problem:
      'Comic pages are images, so the browser’s built-in translation cannot read them. Readers either wait for community translations or copy text by hand. The tool had to work on any website, keep API keys out of the browser, run without infrastructure costs, and never break the pages it runs on.',
    solution: [
      'Manifest V3 extension built with WXT, React 19 and strict TypeScript. The on-page UI lives inside a Shadow DOM so the host site’s CSS cannot leak in or out.',
      'A local FastAPI backend does the heavy work: PaddleOCR for Japanese (including vertical text), Korean, Chinese and English; LLM translation; and OpenCV inpainting to remove the original text.',
      'Every network call goes through the background service worker. API keys live only in the backend’s git-ignored .env file — never in the extension.',
      'Translations are drawn as fixed-position elements over the page, auto-fitting the font to the largest rectangle inside each detected speech bubble.',
    ],
    architecture: {
      caption: 'Message-passing between extension contexts, one HTTP boundary to a localhost-only backend.',
      layers: [
        {
          label: 'Browser',
          nodes: [
            { name: 'Popup / Options', note: 'React' },
            { name: 'Content script', note: 'Shadow DOM UI' },
            { name: 'PDF viewer', note: 'pdf.js' },
          ],
        },
        {
          label: 'Extension core',
          nodes: [
            { name: 'Background service worker', note: 'typed messaging' },
            { name: 'Cache', note: 'SHA-256 keyed, LRU' },
          ],
        },
        {
          label: 'Local backend · 127.0.0.1',
          nodes: [
            { name: '/ocr', note: 'PaddleOCR' },
            { name: '/translate', note: 'Groq → Gemini' },
            { name: '/inpaint', note: 'OpenCV' },
          ],
        },
      ],
    },
    stack: [
      'TypeScript',
      'React 19',
      'WXT',
      'Tailwind CSS v4',
      'Zustand',
      'Vitest',
      'pdf.js',
      'Python 3.12',
      'FastAPI',
      'PaddleOCR',
      'OpenCV',
      'Groq / Gemini API',
    ],
    features: [
      { name: 'Region select & translate (Alt+Shift+L)', status: 'shipped' },
      { name: 'One-click “translate visible images”', status: 'shipped' },
      { name: 'In-image mode: erase text + fill speech bubbles', status: 'shipped' },
      { name: 'Source/target language selection (ja · ko · zh · en · vi)', status: 'shipped' },
      { name: 'Translation styles & personal glossary', status: 'shipped' },
      { name: 'OCR + translation cache, prefetch of next images', status: 'shipped' },
      { name: 'Built-in PDF viewer', status: 'shipped' },
      { name: 'Fallback OCR model for hard-to-read text', status: 'in-progress' },
      { name: 'Docker image & token auth for remote hosting', status: 'shipped' },
    ],
    decisions: [
      {
        title: 'Inject the content script on demand',
        why: 'No broad host permission is requested. The extension reads nothing on a page until the user activates it.',
      },
      {
        title: 'Lock the backend to localhost',
        why: 'Listens on 127.0.0.1 only, requires a custom client header, returns no CORS headers and checks the Host header — so a random web page cannot spend the user’s LLM quota, and DNS-rebinding is blocked.',
      },
      {
        title: 'OpenCV inpainting instead of an AI model',
        why: 'An AI inpainting model would add roughly a gigabyte of PyTorch. Classical Telea inpainting runs on CPU in milliseconds per region and was good enough on the test set.',
      },
      {
        title: 'Keep the slower OCR detector',
        why: 'A benchmark showed the mobile detector was about 2.5× faster, but it broke Korean detection and missed short Japanese columns. Accuracy won.',
      },
      {
        title: 'Provider abstraction with fallback',
        why: 'Groq first, Gemini on 429/5xx/network errors, one retry on malformed JSON. Both offer free tiers, so translation has no per-request cost.',
      },
    ],
    challenges: [
      {
        title: 'Screen captures that don’t line up',
        body: 'Chrome rounds screenshot sizes at fractional device-pixel ratios (1.25, 1.1…). The crop scale is now measured from the real capture width instead of trusting devicePixelRatio.',
      },
      {
        title: 'Browser capture rate limit',
        body: 'Chrome allows about two visible-tab captures per second. Regions that are fully on screen are batched into a single capture.',
      },
      {
        title: 'Keeping decisions traceable',
        body: 'Each architectural choice is recorded with its reason (D1–D49) in the project docs, so later changes can be checked against why things were done.',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/VihKag/mangalens-ai' }],
  },
  {
    slug: 'wms',
    code: 'CF-02',
    name: 'WMS',
    kind: 'Warehouse management system',
    period: '2026',
    status: { label: 'In development', tone: 'in-progress' },
    summary:
      'A standalone warehouse management module — receiving, shipping, transfers, stock counts, adjustments, tool loans and disposal — built around an immutable inventory ledger and approval workflows stored as data, designed to plug into an ERP, MES or B2B system through a REST API. On the warehouse floor it adds an operations dashboard, a live map of every storage bin, a handheld barcode-scanner screen and an Android scanning app that keeps working when the Wi-Fi drops.',
    demo: {
      src: './media/wms-ops-demo.mp4',
      poster: './media/wms-ops-demo-poster.jpg',
      duration: '1:27',
      caption:
        'Screen recording of the operations dashboard, the warehouse map, then a put-away and a pick done on the handheld scanner screen, where scanning the wrong bin is refused. Runs in the front end’s mock mode with sample data, no database attached; on-screen captions are in Vietnamese.',
    },
    extraDemos: [
      {
        src: './media/wms-scanner-demo.mp4',
        poster: './media/wms-scanner-demo-poster.jpg',
        duration: '1:14',
        label: 'Android app',
        portrait: true,
        caption:
          'The Android scanning app: put-away online, then put-away and pick with the connection cut, two actions waiting, both synced once back online, and a camera scan. Recorded from the app’s web build in a phone-sized browser with sample data; captions in Vietnamese.',
      },
    ],
    problem:
      'Stock has to be exact per warehouse, location and lot, and every change must trace back to an approved document. The module had to connect to existing ERP, MES or B2B systems without them touching its database, run on SQL Server 2014, and stay correct when several people act on the same document at the same moment.',
    solution: [
      'ASP.NET Core 10 Web API in three layers: Core (entities and rules, no framework dependencies), Infrastructure (EF Core, ledger engine, workflow engine, JWT) and Api (controllers, middleware).',
      'Every stock movement is written to an append-only ledger table. Current balances are derived from it and can only be changed by the ledger engine — database triggers block any other write.',
      'Document lifecycles (draft → submitted → approved → … → completed) are rows in a workflow table, so adding an approval step is a data change, not a code change.',
      'React 19 front end with 15 modules. It follows strict UI rules: read-only by default, explicit Save / Cancel, and a confirmation dialog naming the action and document before anything is posted.',
      'For the floor: a large-text, one-column screen for keyboard-wedge scanners (USB, Bluetooth or an Android device with a built-in scanner). It guides put-away to a suggested bin and walks the picker bin by bin in route order. Bin and product labels are printed as Code 128 barcodes.',
      'An Android app for storekeepers (React Native with Expo, TypeScript) covers put-away, picking and stock lookup with a built-in laser scanner or the phone camera. Without a connection it keeps working: scans are checked against bins and products saved on the device, and each action waits in a queue until the network is back.',
      'An operations dashboard counts the documents waiting at each step from receiving to shipping, charts 14 days of inbound and outbound lines from the ledger and lists what needs attention: expired or expiring lots, low stock, overdue loans.',
    ],
    architecture: {
      caption: 'External systems talk to the REST API only; the database guards the ledger itself.',
      layers: [
        {
          label: 'Clients',
          nodes: [
            { name: 'React SPA', note: '15 modules' },
            { name: 'Handheld scanner', note: 'RF screen · Android app' },
            { name: 'ERP / MES / B2B', note: 'REST API only' },
          ],
        },
        {
          label: 'ASP.NET Core 10 API',
          nodes: [
            { name: 'Workflow engine', note: 'transitions as data' },
            { name: 'Ledger engine', note: 'single writer' },
            { name: 'Auth & audit', note: 'JWT · roles · SoD' },
          ],
        },
        {
          label: 'SQL Server',
          nodes: [
            { name: 'Inventory ledger', note: 'append-only' },
            { name: 'Balances', note: 'trigger-guarded' },
            { name: 'Workflow & audit', note: '58 tables' },
          ],
        },
      ],
    },
    stack: [
      'C#',
      'ASP.NET Core 10',
      'Entity Framework Core',
      'SQL Server',
      'T-SQL',
      'React 19',
      'React Router 7',
      'Vite',
      'JWT',
      'xUnit',
      'Docker',
      'GitHub Actions',
      'Playwright',
      'React Native',
      'Expo',
      'TypeScript',
      'Vitest',
    ],
    features: [
      { name: 'Receiving with QC and put-away; customer returns', status: 'shipped' },
      { name: 'Shipping: reserve, pick, pack, ship', status: 'shipped' },
      { name: 'Warehouse transfers with in-transit stock', status: 'shipped' },
      { name: 'Stock counts that generate adjustments automatically', status: 'shipped' },
      { name: 'Tool loans and disposal through a scrap warehouse', status: 'shipped' },
      { name: 'Reversal of posted documents; period lock', status: 'shipped' },
      { name: 'Excel import, printable receipt / issue slips, global search', status: 'shipped' },
      { name: 'Roles, warehouse scopes and segregation of duties', status: 'shipped' },
      { name: 'Operations dashboard: work queue per step, 14-day throughput, alerts', status: 'shipped' },
      { name: 'Warehouse map: bins colored by stock, reservation and expiry; find by SKU or lot', status: 'shipped' },
      { name: 'Handheld scanner screen: lookup, guided put-away and pick', status: 'shipped' },
      { name: 'Code 128 bin and product labels', status: 'shipped' },
      { name: 'Android scanning app: put-away, pick, lookup; laser or camera scanning', status: 'shipped' },
      { name: 'Offline mode: actions queue on the device and sync later without double posting', status: 'shipped' },
      { name: 'Lot trace: which document a lot came in on, where it moved, who received it', status: 'shipped' },
      { name: 'Browser UI tests and recorded demo videos (Playwright)', status: 'shipped' },
      { name: 'Validation against a live SQL Server database', status: 'in-progress' },
      { name: 'Trial on Android devices, physical scanners and label printers', status: 'planned' },
      { name: 'ERP / MES webhooks (outbox + delivery worker)', status: 'planned' },
      { name: 'Serial numbers and RFID', status: 'planned' },
    ],
    decisions: [
      {
        title: 'Enforce the ledger in the database',
        why: 'UPDATE and DELETE on the ledger are rejected by triggers, not just by application code — so no script, report tool or future service can quietly rewrite stock history.',
      },
      {
        title: 'Correct posted documents by reversal',
        why: 'A completed document is never edited. Approving a reversal posts counter-entries for all its ledger lines in one transaction, and the original stays as it was for the audit trail.',
      },
      {
        title: 'Workflows as data',
        why: 'Allowed status transitions, and who may perform them, live in a table. Businesses with different approval chains get them through configuration instead of a fork of the code.',
      },
      {
        title: 'Configuration over hard-coding',
        why: 'Rules such as allowing negative stock, requiring QC or requiring put-away are settings per company, overridable per warehouse.',
      },
      {
        title: 'Accept a serialization point for correctness',
        why: 'Correctness was ranked above throughput. Ledger writes queue per company — estimated at about 20 postings per second, against a projected peak of about one per second.',
      },
      {
        title: 'Exact matches only when scanning',
        why: 'A scan either matches one bin, product, case, lot or document exactly, or it is rejected. Fuzzy search suits people typing; a scanner confirming the right bin must never guess. Scanner prefixes and control characters are stripped first.',
      },
      {
        title: 'Business rules as pure, tested functions',
        why: 'Which step a document is waiting at, how a bin is colored, how a scanned code is cleaned: each is a plain function in the core layer with unit tests, and the mock server mirrors it so the demo behaves like the real API.',
      },
      {
        title: 'One key per action, kept until it lands',
        why: 'The app gives each put-away or pick an idempotency key when it is created, not when it is sent. If the response is lost and the action is sent again, the server returns the first result instead of posting the stock twice.',
      },
    ],
    challenges: [
      {
        title: 'Two people, one document',
        body: 'Each posting locks the document row before reading its status, then commits status, ledger entries and history in one transaction. The second click gets HTTP 409 instead of a double posting. Balance rows are locked in a fixed order to avoid deadlocks, and document numbers come from a single atomic UPDATE.',
      },
      {
        title: 'Keeping three layers in sync',
        body: 'The front end, the mock server and the API were checked against each other by script in an October 2026 system review: all 142 front-end calls had a mock route, and 129 had an API route — the rest belonged to the integration back end not yet built. The EF Core model matched the SQL scripts on all 58 tables.',
      },
      {
        title: 'Proving it works without a database',
        body: 'The SQL Server connection was deliberately postponed, so every change is checked three ways: 328 back-end unit tests, scripted scenarios against the mock server, and Playwright tests that click through the real screens in a browser. The same Playwright scripts record the demo videos.',
      },
      {
        title: 'Testing a phone app without a phone',
        body: 'No Android device or emulator was available, so the app is tested through its web build: Playwright drives it in a Pixel 7-sized browser, and a fake camera plays a video of a barcode drawn by the same Code 128 encoder that prints the labels. Unit tests run the real mock server in Node to check that an action resent after a lost response is posted once. Camera, vibration and secure storage on a real device are still to be tested.',
      },
      {
        title: 'Building for SQL Server 2014',
        body: 'No JSON functions, no row-level security, no CREATE OR ALTER. The database setup script is idempotent, and the SQL generated by EF Core was inspected to confirm it runs on that version.',
      },
    ],
    links: [],
  },
]

export const statusLabel: Record<FeatureStatus, string> = {
  shipped: 'Done',
  'in-progress': 'In progress',
  planned: 'Planned',
  paused: 'On hold',
}
