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
    slug: 'wms',
    code: 'CF-01',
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
  {
    slug: 'ai-manufacturing-assistant',
    code: 'CF-02',
    name: 'AI Manufacturing Assistant',
    kind: 'Manufacturing data app with an AI assistant',
    period: '2026',
    status: { label: 'In development', tone: 'in-progress' },
    summary:
      'A manufacturing management web app — KPI dashboard, production, quality, machine and warehouse pages, six reports with Excel export — with an AI chat that answers questions in Vietnamese from the factory database. Answers come from tested KPI tools or from SQL the AI writes, which is checked, run read-only and limited to the factories the user is allowed to see.',
    demo: {
      src: './media/ama-demo.mp4',
      poster: './media/ama-demo-poster.jpg',
      duration: '2:28',
      caption:
        'Screen recording with demo data: the dashboard, AI answers with a chart, a table and their data source, a follow-up question, a question answered with checked SQL, refusals for a factory outside the user’s scope and for a request to change data, then an AI report summary. The app and its answers are in Vietnamese; answers were generated live by a free cloud model.',
    },
    problem:
      'Factory managers want answers such as “which line stopped most this month?” without waiting for someone to build a report. Letting an LLM query the database is risky: it can invent numbers, read data the user may not see, or run harmful SQL. The app also had to run on SQL Server 2014 with Windows authentication only, cost nothing to operate, and keep a single source of truth for KPI formulas.',
    solution: [
      'ASP.NET Core 10 Web API with EF Core and SQL Server; React 19 + Vite front end in JavaScript with Tailwind CSS and Recharts; Docker Compose with nginx for deployment.',
      'The AI chooses an action through a JSON protocol that works with any OpenAI-compatible model: call a KPI tool that reuses the dashboard and report services, ask a clarifying question, refuse, or write SQL for questions no tool covers.',
      'AI-written SQL is parsed with Microsoft’s T-SQL parser (ScriptDom) and rejected unless it is a single SELECT on the reporting views — no stacked statements, system tables, 3- or 4-part names or hints. It then runs under a database user that can only read those views, with a row cap and a timeout.',
      'Each user’s factories and lines are enforced inside SQL Server, so a view returns no rows when no scope is set. Every answer shows its data source, and a number check flags figures in the AI text that are not in the computed results.',
      'Five roles with per-factory data scope, forced password change, and an AI query log that records each question with its tool or SQL, outcome and token use.',
    ],
    architecture: {
      caption: 'AI tools call the same services as the dashboard; AI-written SQL can only reach the read-only reporting views.',
      layers: [
        {
          label: 'Browser',
          nodes: [
            { name: 'React SPA', note: 'dashboard · lists · reports' },
            { name: 'AI chat', note: 'Vietnamese · chart / table' },
          ],
        },
        {
          label: 'ASP.NET Core 10 API',
          nodes: [
            { name: 'KPI services', note: 'one formula class' },
            { name: 'AI orchestration', note: 'JSON actions · tools' },
            { name: 'SQL checker', note: 'ScriptDom · SELECT only' },
          ],
        },
        {
          label: 'Data & model',
          nodes: [
            { name: 'SQL Server tables', note: 'EF Core' },
            { name: 'Reporting views', note: 'read-only user · row scope' },
            { name: 'LLM', note: 'Groq free tier or Ollama' },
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
      'ScriptDom',
      'React 19',
      'Vite',
      'JavaScript',
      'Tailwind CSS',
      'Recharts',
      'xUnit',
      'Vitest',
      'Docker',
      'nginx',
      'GitHub Actions',
      'Groq / Ollama',
    ],
    features: [
      { name: 'Dashboard: production, quality, machine and warehouse KPIs against targets', status: 'shipped' },
      { name: 'Production, quality, machine and warehouse lists with detail pages', status: 'shipped' },
      { name: 'Six reports with Excel export and print', status: 'shipped' },
      { name: 'AI chat in Vietnamese with charts, tables and the data source of every answer', status: 'shipped' },
      { name: 'One-click AI summary on reports', status: 'shipped' },
      { name: 'Roles, per-factory data scope and user management', status: 'shipped' },
      { name: 'AI query log for administrators', status: 'shipped' },
      { name: 'Docker Compose with nginx and a deployment guide', status: 'shipped' },
      { name: 'First CI run on GitHub (tests on SQL Server 2022, compose smoke test)', status: 'in-progress' },
    ],
    decisions: [
      {
        title: 'Read-only SQL through an impersonated user',
        why: 'The server allows Windows authentication only, so a separate SQL login was not an option. AI-written SQL runs as a database user created without a login, entered with EXECUTE AS on a non-pooled connection; its only right is SELECT on the reporting schema. Base tables were confirmed denied on the local server.',
      },
      {
        title: 'Row scope without row-level security',
        why: 'SQL Server 2014 has neither row-level security nor SESSION_CONTEXT. Scope is computed once in C# and handed to SQL as data through a scope table and CONTEXT_INFO; with no context set, the views return nothing.',
      },
      {
        title: 'One KPI formula class',
        why: 'KPI formulas live in one pure static class used by the dashboard, the reports and the AI tools, so a chat answer cannot disagree with the dashboard.',
      },
      {
        title: 'One provider, no automatic fallback',
        why: 'A single OpenAI-compatible provider is configured — Groq’s free tier for the demo, or a local Ollama model for real data. With no fallback, a paid key can never be used by accident.',
      },
      {
        title: 'A JSON action protocol instead of vendor function calling',
        why: 'The model replies with a small JSON action that the server validates, which works with any OpenAI-compatible model, including small local ones.',
      },
    ],
    challenges: [
      {
        title: 'Proving the numbers',
        body: 'Integration tests recompute the dashboard KPIs with plain SQL and compare them. AI tests use a scripted fake model to cover every path: tool answers, clarifications, refusals, rejected or repaired SQL, invented numbers and provider failures. Locally, 375 back-end and 110 front-end tests pass.',
      },
      {
        title: 'Closing the gaps in the SQL checker',
        body: 'Tests attack the checker with stacked statements, system tables, 3-part names, hints and disallowed functions. The impersonated user can still see system metadata in master, msdb and tempdb, so the ban on 3- and 4-part names is mandatory rather than optional.',
      },
      {
        title: 'A live test on a free tier',
        body: 'Fifteen test questions are asked as the role each one names, and the action and tool the assistant picks are compared with the expected ones. On Groq’s free tier (about 100 requests a day) all 15 passed after the prompt and code fixes the first runs led to.',
      },
    ],
    links: [],
  },
  {
    slug: 'kpi-dashboard',
    code: 'CF-03',
    name: 'Production KPI Dashboard',
    kind: 'Manufacturing analytics dashboard',
    period: '2026',
    status: { label: 'Complete · sample data and CSV', tone: 'shipped' },
    summary:
      'A production KPI dashboard: OEE with availability, performance and quality, output against plan, yield, scrap and downtime, with trends, a loss waterfall, Pareto charts and a line-by-day heat map. It runs on generated sample data or an imported CSV, and the data source sits behind one function so an API or MES feed can replace it without touching the charts.',
    problem:
      'Production figures are recorded per line, shift and day, and averaging percentages across them gives wrong totals. Supervisors need to see at a glance which line is losing time, why, and whether it is improving — on a desk screen or on a TV on the shop floor.',
    solution: [
      'React 18 + Vite with Ant Design 5 and Recharts 3. All KPI math lives in one module with its own tests.',
      'When lines, shifts or days are combined, raw minutes and quantities are summed first and ratios computed afterwards — never an average of percentages.',
      'Global filters for date range (with presets), plant, line and shift. Clicking a line in the OEE ranking filters the whole dashboard, and every chart can switch to a data table.',
      'CSV import with a downloadable template: one row per line, shift and day; invalid rows are skipped and listed.',
      'Light, dark and system themes with a palette checked for color-blind readers; ?theme=dark pins the dark theme for a shop-floor TV.',
    ],
    architecture: {
      caption: 'Every chart reads the same filtered records through one KPI module.',
      layers: [
        {
          label: 'Data',
          nodes: [
            { name: 'Sample generator', note: 'lines · shifts · days' },
            { name: 'CSV import', note: 'Papa Parse · row checks' },
            { name: 'API / MES', note: 'drop-in replacement' },
          ],
        },
        {
          label: 'KPI engine',
          nodes: [
            { name: 'kpi.js', note: 'sum first, divide last' },
            { name: 'useDashboard', note: 'filters · grouping' },
          ],
        },
        {
          label: 'Views',
          nodes: [
            { name: 'OEE & KPI tiles', note: 'targets · trend' },
            { name: 'Trend · waterfall · Pareto', note: 'Recharts' },
            { name: 'Heat map · line table', note: 'sortable' },
          ],
        },
      ],
    },
    stack: ['JavaScript', 'React 18', 'Vite', 'Ant Design 5', 'Recharts 3', 'Day.js', 'Papa Parse', 'Node test runner'],
    features: [
      { name: 'OEE card: availability, performance, quality, target line, previous-period comparison', status: 'shipped' },
      { name: 'KPI tiles: output, plan attainment, first-pass and final yield, scrap, downtime, UPH', status: 'shipped' },
      { name: 'OEE trend by day, grouped by week for ranges over 62 days', status: 'shipped' },
      { name: 'Loss waterfall from planned time to effective time', status: 'shipped' },
      { name: 'Output against plan; OEE ranking by line with click-to-filter', status: 'shipped' },
      { name: 'Pareto of downtime causes and defect types', status: 'shipped' },
      { name: 'Heat map of OEE by line and day or week; sortable detail table with totals', status: 'shipped' },
      { name: 'CSV import with template and row-level error list', status: 'shipped' },
      { name: 'Light, dark and system themes', status: 'shipped' },
      { name: 'Live data from an API or MES', status: 'planned' },
    ],
    decisions: [
      {
        title: 'Sum first, divide last',
        why: 'Averaging the OEE of each line weighs a short shift the same as a full one. Combined figures are computed from summed minutes and quantities, and a test checks it.',
      },
      {
        title: 'Keep the data source behind one function',
        why: 'The dashboard only needs records in one documented schema, so replacing the sample generator with an API or MES call leaves every calculation and chart unchanged.',
      },
      {
        title: 'A table behind every chart',
        why: 'Each chart can switch to the numbers it shows, so values can be read exactly instead of estimated from bar heights.',
      },
      {
        title: 'Targets and lists in configuration',
        why: 'KPI targets, OEE status thresholds, shifts, downtime causes and defect types are set in one config file rather than in the components.',
      },
    ],
    challenges: [
      {
        title: 'Long date ranges',
        body: 'A daily trend over several months becomes unreadable, so the OEE trend and heat map switch from days to weeks when the range is longer than 62 days.',
      },
      {
        title: 'Imperfect exports',
        body: 'Real CSV exports contain bad rows. Rows that fail validation are skipped and listed with the reason, so one bad line does not block the whole import.',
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
