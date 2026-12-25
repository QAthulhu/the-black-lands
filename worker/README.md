# Edit-suggestion Worker

1. Create a fine-grained GitHub token: Settings → Developer settings → Fine-grained tokens →
   only repository `the-black-lands`, permission **Issues: Read and write**, nothing else.
2. In Cloudflare: Workers & Pages → Create → Worker → paste `edit-worker.js` → Deploy.
3. Worker → Settings → Variables and Secrets → add secret `GITHUB_TOKEN` = the token.
4. Put the worker's URL in `WORKER_URL` in `quartz/components/scripts/editsuggest.inline.ts`.
