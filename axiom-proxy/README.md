# AXIOM Secure Proxy (Cloudflare Worker)

Deploy this tiny proxy once so **AXIOM** on **NEXORA** can call your **new Gemini API key** safely — **without ever exposing the key in React code, browser DevTools, or GitHub**.

## 2-Minute Secure Setup

1. Install Wrangler CLI & log in to your free Cloudflare account:
   ```bash
   npm install -g wrangler
   wrangler login
   ```
2. Inside `axiom-proxy/`, store your **new** Gemini API key as an encrypted secret (never paste it into code):
   ```bash
   cd axiom-proxy
   wrangler secret put GEMINI_API_KEY
   ```
3. Deploy the Worker:
   ```bash
   wrangler deploy
   ```
4. Copy the generated HTTPS URL (e.g. `https://axiom-proxy.<your-subdomain>.workers.dev`).
5. Open **NEXORA → Ask AXIOM → Security & Endpoint** and paste ONLY that Worker URL (never the Gemini key).

## Built-in Protections

- **Encrypted Secret Storage:** Key lives exclusively inside Cloudflare Secrets (`env.GEMINI_API_KEY`) and is sent via `x-goog-api-key` header (not URL query string).
- **Strict CORS Allowlist:** Accepts browser calls only from `https://coder0010-cmd.github.io` and local dev (`localhost:4173` / `5173`).
- **Rate Limiting & Size Caps:** Blocks burst abuse (`20 req/min/IP`) and caps prompt/context payload size.
- **Prompt Injection Boundary:** Dynamic GitHub project metadata is enclosed inside `<untrusted_context>` delimiters.
- **Safe Error Responses:** Never echoes API keys or upstream stack traces.
