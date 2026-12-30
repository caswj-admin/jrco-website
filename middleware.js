/* Password page for the Sponsors section while it is being designed.
   Runs on Vercel before /sponsors and everything under it. Only a fingerprint of the
   password is kept here, because this repository is public.
   To open the section to everyone, delete this file and put the sponsor pages back in sitemap.xml. */
export const config = { matcher: ["/sponsors", "/sponsors/:path*"] };

const CHECK = "b59e27c1f36778c1181196d2b6f7ee3251c8f0560d25e756d36a6174985c5479";
const COOKIE = "jrco_sponsors";
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const enc = new TextEncoder();

async function valid(token) {
  return !!token && hex(await crypto.subtle.digest("SHA-256", enc.encode(token))) === CHECK;
}
async function tokenFor(password) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode("jrco-sponsors-preview"), iterations: 100000 }, key, 256));
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const match = (request.headers.get("cookie") || "").match(/(?:^|;\s*)jrco_sponsors=([0-9a-f]{64})/);
  if (match && await valid(match[1])) return; // signed in: show the page

  let wrong = false;
  if (request.method === "POST") {
    let password = "";
    try { password = String((await request.formData()).get("password") || "").trim().slice(0, 100); } catch {}
    const token = password && await tokenFor(password);
    if (await valid(token)) {
      return new Response(null, { status: 303, headers: {
        Location: url.pathname + url.search,
        "Set-Cookie": COOKIE + "=" + token + "; Path=/sponsors; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax",
        "Cache-Control": "no-store" } });
    }
    wrong = true;
  }
  return new Response(page(wrong), { status: 401, headers: {
    "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}

const page = (wrong) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sponsors preview | Jordan River Chamber Orchestra</title>
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Carlito:wght@400;700&amp;family=Crimson+Pro:wght@500&amp;display=swap">
<link rel="stylesheet" href="/assets/site.css">
<style>
body{background:var(--sky);min-height:100vh;display:grid;place-items:center;padding:24px 16px}
main{background:#fff;width:min(460px,100%);padding:clamp(28px,6vw,48px)}
h1{font-size:2.2rem;color:var(--riv);margin:28px 0 12px}
label{display:block;font-weight:700;margin:24px 0 6px}
input{width:100%;min-height:48px;padding:10px 12px;font:inherit;border:1px solid var(--cat);border-radius:4px}
.err{font-weight:700;margin:10px 0 0}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;margin-top:20px}
</style>
</head>
<body>
<main>
<img src="/assets/logos/jrco/logo_horizontal.svg" alt="Jordan River Chamber Orchestra" width="176" height="60">
<h1>This page is coming soon.</h1>
<p>Our Sponsors page is being prepared. If you have the preview password, enter it here.</p>
<form method="post">
<label for="password">Password</label>
<input id="password" name="password" type="password" autocomplete="current-password" required autofocus${wrong ? ' aria-invalid="true" aria-describedby="err"' : ""}>
${wrong ? '<p class="err" id="err" role="alert">That password didn\u2019t work. Please try again.</p>' : ""}
<div class="row"><button class="btn" type="submit">View page</button><a href="/">Back to home</a></div>
</form>
</main>
<script src="/assets/buttons.js" defer></script>
</body>
</html>`;
