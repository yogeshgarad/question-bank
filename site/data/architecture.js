// Architecture tab.
// Group fields: title, description, diagram (always-visible flow), items.
// Item fields: title, summary, definition, points, diagram, compile, example.
(window.QB_SECTIONS = window.QB_SECTIONS || []).push({
  id: "architecture",
  label: "Architecture",
  description: "Delivery process, cloud basics and frontend architecture concepts.",
  groups: [
    // ------------------------------------------------------------------
    {
      title: "CI/CD Process",
      description: "End-to-end flow for quick revision. Open a card for the details.",
      diagram: `
<div class="dg">
  <p class="flow-phase">① Build: Continuous Integration</p>
  <div class="flow-row">
    <div class="dg-step"><b>Code + PR</b><small>feature branch, code review</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>CI pipeline</b><small>install · lint · unit test · build</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Artifact</b><small>versioned build (dist / Docker image)</small></div>
  </div>
  <p class="flow-phase" style="margin-top:12px">② Promote: Continuous Delivery</p>
  <div class="flow-row">
    <div class="dg-step"><b>DEV</b><small>auto-deploy, dev testing</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>Staging / UAT</b><small>QA, regression, prod-like</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step gate"><b>Release prep</b><small>version · DB migration · backup</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step gate"><b>Go / No-Go</b><small>+ manual approval</small></div>
  </div>
  <p class="flow-phase" style="margin-top:12px">③ Release &amp; verify</p>
  <div class="flow-row">
    <div class="dg-step prod"><b>Production</b><small>blue-green / canary / rolling</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>Smoke test</b><small>key flows work?</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>Monitor</b><small>metrics · logs · alerts</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step bad"><b>Issue?</b><small>rollback → RCA → fix</small></div>
  </div>
  <p class="dg-cap">Same artifact is promoted DEV → Staging → Prod: build once, deploy many.</p>
</div>`,
      items: [
        {
          title: "CI/CD Fundamentals",
          summary: "CI, Continuous Delivery, Continuous Deployment.",
          definition: "CI/CD automates building, testing and releasing code so changes ship small, often and safely.",
          points: [
            "<b>Continuous Integration (CI)</b>: every push/PR is automatically built and tested; catches bugs early.",
            "<b>Continuous Delivery</b>: every passing build is <i>ready</i> to release; production deploy needs a <b>manual approval</b>.",
            "<b>Continuous Deployment</b>: every passing build goes to production <b>automatically</b>, no human step.",
            "Benefits: faster releases, fewer merge conflicts, repeatable deploys, quick rollback.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Code</b></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Build + Test</b><small>CI</small></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Staging</b></div><div class="dg-arrow">→</div>
    <div class="dg-step gate"><b>Manual approval</b><small>Delivery only</small></div><div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>Production</b></div>
  </div>
  <p class="dg-cap">Delivery = human clicks "deploy". Deployment = no human gate; tests decide.</p>
</div>`,
        },
        {
          title: "GitHub Actions",
          summary: "Workflows, runners, jobs, steps, secrets, artifacts.",
          definition: "GitHub's built-in CI/CD: YAML files in <code>.github/workflows/</code> run automatically on repo events.",
          points: [
            "<b>Workflow</b>: one YAML file; the whole automated process.",
            "<b>Trigger (<code>on</code>)</b>: push, pull_request, schedule, manual <code>workflow_dispatch</code>.",
            "<b>Runner</b>: machine that runs the job (GitHub-hosted <code>ubuntu-latest</code> or self-hosted).",
            "<b>Job</b>: group of steps on one runner; jobs run in parallel unless <code>needs:</code> is set.",
            "<b>Step</b>: one command (<code>run</code>) or reusable action (<code>uses</code>).",
            "<b>Secrets</b>: encrypted values (tokens, keys) read as <code>${{ secrets.NAME }}</code>; never in code.",
            "<b>Artifacts</b>: files saved from a job (build output, reports) to share with later jobs.",
            "<b>Environments</b>: dev / staging / prod with their own secrets and required reviewers.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step"><b>Event</b><small>push / PR</small></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Workflow</b><small>ci.yml</small></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Job: build</b><small>runner: ubuntu<br>steps: checkout → install → test → build</small></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Artifact</b><small>dist/</small></div><div class="dg-arrow">→</div>
    <div class="dg-step gate"><b>Job: deploy</b><small>needs: build<br>environment: prod</small></div>
  </div>
</div>`,
          example: `# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --watch=false
      - run: npm run build -- --configuration=production
      - uses: actions/upload-artifact@v4
        with: { name: dist, path: dist/ }

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: production        # requires reviewer approval
    steps:
      - uses: actions/download-artifact@v4
        with: { name: dist }
      - run: ./deploy.sh
        env:
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}`,
        },
        {
          title: "Deployment Pipeline",
          summary: "DEV → Staging → Production.",
          definition: "The same build moves through environments, getting more checks and closer to real users at each stage.",
          points: [
            "<b>DEV</b>: auto-deployed on merge; developers verify integration.",
            "<b>Staging / UAT</b>: copy of production; QA regression, UAT sign-off, performance checks.",
            "<b>Production</b>: real users; deployed only after approval.",
            "<b>Build once, deploy many</b>: promote the same artifact; only config/env variables change.",
            "Branch mapping example: <code>develop</code> → DEV, <code>release/*</code> → Staging, <code>main</code> + tag → Prod.",
          ],
        },
        {
          title: "Release Preparation",
          summary: "Planning, versioning, migrations, backups, Go/No-Go.",
          definition: "Everything done before the production deploy to make the release predictable and reversible.",
          points: [
            "<b>Release planning</b>: scope, release notes, date/time window, owners, communication.",
            "<b>Versioning</b>: Semantic Versioning <code>MAJOR.MINOR.PATCH</code> (breaking.feature.fix); tag in git <code>v2.3.1</code>.",
            "<b>DB migrations</b>: scripted and tested on staging; backward compatible so rollback still works.",
            "<b>Backups</b>: take DB and config backups right before deploy; confirm restore works.",
            "<b>Go / No-Go meeting</b>: QA sign-off, no open blockers, rollback plan ready, team on call → decide.",
          ],
          example: `Go / No-Go checklist
[x] QA + UAT sign-off on staging
[x] No open P1/P2 bugs
[x] Release notes + version tag v2.3.0
[x] DB migration tested, backup taken
[x] Rollback plan + owner ready
[x] Support / on-call informed`,
        },
        {
          title: "Production Deployment",
          summary: "Approvals, strategies, rollback.",
          definition: "Releasing to real users in a controlled way, with a fast path back if something breaks.",
          points: [
            "<b>Approvals</b>: required reviewer / change ticket before the prod job runs.",
            "<b>Rolling</b>: update servers a few at a time; no downtime.",
            "<b>Blue-Green</b>: deploy to an idle copy (green), then switch traffic; rollback = switch back.",
            "<b>Canary</b>: send 5–10% of users to the new version, watch metrics, then increase.",
            "<b>Feature flags</b>: ship code switched off; turn on without redeploying.",
            "<b>Rollback</b>: redeploy the previous artifact/tag, or switch traffic back; DB changes must be reversible.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-row">
    <div class="dg-col"><div class="dg-title">Blue-Green</div>
      <div class="dg-steps">
        <div class="dg-step"><b>Blue v1</b><small>live → idle</small></div>
        <div class="dg-arrow">⇄</div>
        <div class="dg-step prod"><b>Green v2</b><small>idle → live</small></div>
      </div></div>
    <div class="dg-col"><div class="dg-title">Canary</div>
      <div class="dg-steps">
        <div class="dg-step prod"><b>5%</b></div><div class="dg-arrow">→</div>
        <div class="dg-step prod"><b>25%</b></div><div class="dg-arrow">→</div>
        <div class="dg-step prod"><b>100%</b></div>
      </div></div>
  </div>
  <p class="dg-cap">Both allow a fast rollback: switch traffic back to the old version.</p>
</div>`,
        },
        {
          title: "Post-deployment",
          summary: "Smoke test, validation, monitoring, alerts, logs, RCA.",
          definition: "Confirm the release works for real users, and react fast if it doesn't.",
          points: [
            "<b>Smoke testing</b>: quick check of critical paths right after deploy: app loads, login, main API.",
            "<b>Functional validation</b>: verify the new features and key business flows in production.",
            "<b>Monitoring</b>: error rate, response time, CPU/memory, traffic dashboards (Grafana, Datadog, App Insights).",
            "<b>Alerts</b>: automatic notifications when metrics cross limits (Slack, email, PagerDuty).",
            "<b>Logs</b>: central logs (ELK, CloudWatch) and frontend error tracking (Sentry) to trace issues.",
            "<b>RCA</b> (Root Cause Analysis): after an incident, find why it happened (5 Whys), fix, add tests, document.",
          ],
          diagram: `
<div class="dg">
  <div class="dg-steps">
    <div class="dg-step prod"><b>Smoke test</b></div><div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>Validate</b></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>Monitor</b></div><div class="dg-arrow">→</div>
    <div class="dg-step bad"><b>Alert</b></div><div class="dg-arrow">→</div>
    <div class="dg-step bad"><b>Rollback / hotfix</b></div><div class="dg-arrow">→</div>
    <div class="dg-step"><b>RCA</b><small>prevent repeat</small></div>
  </div>
</div>`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Cloud Basics (AWS and Google Cloud)",
      description: "EC2, S3, RDS and BigQuery at a basic level. The flow below shows where each one fits in a web app.",
      diagram: `
<div class="dg">
  <div class="flow-row">
    <div class="dg-step"><b>User</b><small>opens the website</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>CloudFront + S3</b><small>Angular files</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>EC2</b><small>REST API</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step"><b>RDS</b><small>MySQL database</small></div>
    <div class="dg-arrow">→</div>
    <div class="dg-step prod"><b>BigQuery</b><small>reports on large data</small></div>
  </div>
  <p class="dg-cap">The browser loads the Angular files first, then calls the API. BigQuery is optional and gets a copy of the data for analytics.</p>
</div>`,
      items: [
        {
          title: "Cloud Basics",
          summary: "What is cloud? AWS vs Google Cloud names.",
          definition: "Cloud means renting servers, storage and databases over the internet and paying for what you use, instead of buying your own machines.",
          points: [
            "<b>Why use it:</b> quick to start, easy to scale up or down, no hardware to maintain.",
            "<b>IaaS:</b> you manage the server (EC2). <b>PaaS / managed service:</b> the provider manages it (RDS). <b>SaaS:</b> a ready product (Gmail).",
            "<b>Region:</b> a location, such as Mumbai. <b>Availability Zone (AZ):</b> separate data centres inside a region.",
            "<b>IAM:</b> controls who can access what. Give only the access that is needed.",
            "<b>Interview tip:</b> \"I have basic hands-on experience with AWS. My main work is Angular, not DevOps.\"",
          ],
          compile: {
            title: "Same idea, different names",
            from: "AWS",
            to: "Google Cloud",
            input: `EC2         virtual server
S3          file storage
RDS         managed SQL
Redshift    data warehouse
CloudFront  CDN`,
            output: `Compute Engine
Cloud Storage
Cloud SQL
BigQuery
Cloud CDN`,
          },
        },
        {
          title: "AWS EC2",
          summary: "A virtual server in the cloud.",
          definition: "EC2 (Elastic Compute Cloud) gives you a virtual server. You choose the operating system, CPU and memory, and install what you need.",
          points: [
            "<b>Use:</b> run a backend API, such as PHP, .NET or Node.js.",
            "<b>Instance:</b> one running server. <b>AMI:</b> the template used to create it.",
            "<b>Security group:</b> a firewall. It decides which ports are open, such as 443 for HTTPS.",
            "<b>Key pair:</b> used to log in to the server with SSH.",
            "<b>Load balancer + Auto Scaling:</b> share the traffic and add servers when it grows.",
            "<b>Remember:</b> you must update and secure the server yourself.",
          ],
          example: `# Log in to the server
ssh -i my-key.pem ec2-user@<public-ip>`,
        },
        {
          title: "AWS S3",
          summary: "File storage. Can host an Angular app.",
          definition: "S3 (Simple Storage Service) stores files such as images, PDFs, backups and website files.",
          points: [
            "<b>Bucket:</b> the main container, with a globally unique name. <b>Object:</b> one file. <b>Key:</b> its path and name.",
            "<b>Private by default:</b> keep it private. For an Angular app, let only CloudFront read the bucket.",
            "<b>Pre-signed URL:</b> a temporary link to upload or download a private file. The backend creates it, so no AWS key goes to the browser.",
            "<b>CloudFront:</b> a CDN in front of S3. It gives HTTPS and faster loading.",
            "<b>Angular routing:</b> a page refresh can give a 403 or 404 error. Set CloudFront to return <code>index.html</code> for these errors.",
          ],
          example: `ng build
aws s3 sync dist/my-app/browser s3://my-app-bucket --delete

# Clear the old index.html from the CDN
aws cloudfront create-invalidation --distribution-id <id> --paths "/index.html"`,
        },
        {
          title: "AWS RDS",
          summary: "Managed database, such as MySQL.",
          definition: "RDS (Relational Database Service) runs databases like MySQL and PostgreSQL for you. AWS handles setup, backups and patching.",
          points: [
            "<b>RDS vs MySQL on EC2:</b> with RDS, AWS does the maintenance. On EC2, you do everything yourself but have full control.",
            "<b>Automated backups:</b> you can restore the database to an earlier time.",
            "<b>Multi-AZ:</b> keeps a standby copy in another zone. It is for <b>availability</b>.",
            "<b>Read replica:</b> a copy for read queries, such as reports. It is for <b>performance</b>.",
            "<b>Security:</b> keep it in a private network, and allow only the API server to connect. Angular never connects to the database directly.",
          ],
        },
        {
          title: "Google BigQuery",
          summary: "Data warehouse for analytics.",
          definition: "BigQuery is Google Cloud's data warehouse. It runs SQL on very large data without any server to manage.",
          points: [
            "<b>Use:</b> reports, dashboards and analytics on millions or billions of rows.",
            "<b>BigQuery vs MySQL:</b> MySQL is for daily app work, such as saving a payment. BigQuery is for analysing a lot of data.",
            "<b>Columnar storage:</b> it reads only the columns you ask for, so it is fast for reports.",
            "<b>Cost:</b> you pay for storage and, with on-demand pricing, for the data each query reads.",
            "<b>Save cost:</b> avoid <code>SELECT *</code>, and use a partitioned table with a date filter. <code>LIMIT</code> alone usually does not reduce the cost.",
            "<b>From Angular:</b> call your backend API, and the backend runs the query.",
          ],
          example: `-- Total payments per city for one month
SELECT city, SUM(amount) AS total
FROM \`my-project.billing.payments\`
WHERE payment_date BETWEEN '2026-11-01' AND '2026-11-30'
GROUP BY city
ORDER BY total DESC;`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      title: "Frontend Architecture",
      description: "Design concepts for structuring frontend apps.",
      items: [
        {
          title: "Smart vs Presentational components",
          summary: "Container vs UI-only components.",
          definition:
            "Smart (container) components fetch data and manage state. Presentational components only receive inputs and emit outputs, which makes them easy to reuse and test.",
        },
      ],
    },
  ],
});
