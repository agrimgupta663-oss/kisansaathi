# Connecting Live AI Vision Safely (Optional)

KisanSaathi runs in **DEMO MODE** out of the box so you never have to expose secret API keys in browser code.

When you are ready to turn on live Gemini Vision diagnosis for **Plant Leaves, Weeds, Soil Health Cards, Pesticide Bottles, and Forms**:

1. Create a free Cloudflare Worker (or Vercel/Netlify Serverless Function) and paste `vision-proxy.example.js`.
2. Update `ALLOWED_ORIGINS` with your deployed website domain.
3. Add an encrypted secret named `GEMINI_API_KEY` (never commit keys to Git!).
4. Add rate limiting (e.g., 20 scans/IP/day) in Cloudflare dashboard to protect your billing quota.
5. In `index.html`, add ONE line before `js/lib/visionAdapter.js`:
   ```html
   <script>window.KS_VISION_PROXY_URL = "https://your-worker.yourname.workers.dev/analyze";</script>
   ```
6. Notice: if the proxy is unreachable or offline, `visionAdapter.js` automatically falls back to safe offline checklists + `1800-180-1551`!
