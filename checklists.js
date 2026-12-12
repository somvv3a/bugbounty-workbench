/* Workbench data: asset types, per-type test checklists, policy rules, vulnerability presets. */
(function (global) {
  'use strict';

  var ASSET_TYPES = {
    web:      { label: 'Web app',         short: 'WEB',  color: '#4aa8ff', hint: 'A site or web application on a host or path.' },
    api:      { label: 'API',             short: 'API',  color: '#a78bfa', hint: 'REST, GraphQL, gRPC or WebSocket surface.' },
    wildcard: { label: 'Wildcard domain', short: 'WILD', color: '#38e08b', hint: 'Every subdomain under the wildcard the program owns.' },
    domain:   { label: 'Domain',          short: 'DNS',  color: '#2dd4bf', hint: 'One apex domain and its DNS records.' },
    mobile:   { label: 'Mobile app',      short: 'MOB',  color: '#f472b6', hint: 'iOS or Android build listed by the program.' },
    desktop:  { label: 'Desktop app',     short: 'DSK',  color: '#fb923c', hint: 'Windows, macOS or Linux client.' },
    source:   { label: 'Source code',     short: 'SRC',  color: '#eab308', hint: 'A repository or source bundle in scope.' },
    host:     { label: 'Host / IP',       short: 'HOST', color: '#94a3b8', hint: 'A single host, IP address or CIDR range.' },
    other:    { label: 'Other',           short: 'ETC',  color: '#8b98a9', hint: 'Hardware, cloud account, anything else listed.' }
  };

  var CHECKS = {
    web: [
      { id:'w1',  cat:'Recon',          t:'Map the attack surface',            h:'Crawl signed in, list every request, read JS bundles for endpoints and flags, check robots.txt, sitemap.xml and source maps.' },
      { id:'w2',  cat:'Recon',          t:'Hunt old and hidden paths',         h:'/admin, /api/v1 vs /v2, /debug, /staging, .git/, .env, *.zip, *.bak. Compare what the UI calls with what exists.' },
      { id:'w3',  cat:'Authentication', t:'Registration and login abuse',      h:'Duplicate accounts on one email, case and unicode tricks, unverified-email access, login response differences.' },
      { id:'w4',  cat:'Authentication', t:'Password reset flow',               h:'Token length and reuse, reset link host header, token in referer, enumeration by response or timing.' },
      { id:'w5',  cat:'Authentication', t:'MFA bypass',                        h:'Skip the step by direct navigation, tamper with the response, reuse an old code, brute force without a limit.' },
      { id:'w6',  cat:'Session',        t:'Session and cookie handling',       h:'HttpOnly, Secure and SameSite flags; session fixation; does logout kill the token server-side.' },
      { id:'w7',  cat:'Access control', t:'IDOR on object references',         h:'Swap IDs in paths, query strings and JSON bodies for objects of a second account you own.' },
      { id:'w8',  cat:'Access control', t:'Forced browsing and hidden methods',h:'Reach admin routes, PUT/DELETE and internal API paths the UI never sends.' },
      { id:'w9',  cat:'Access control', t:'Privilege escalation by mass assignment', h:'Add role, isAdmin, verified, ownerId to profile and signup payloads; see what sticks.' },
      { id:'w10', cat:'Injection',      t:'Cross-site scripting',              h:'Reflected in search and error pages, stored in profile and comments, DOM sinks: innerHTML, location.hash, eval.' },
      { id:'w11', cat:'Injection',      t:'SQL and NoSQL injection',           h:'Filter, sort and search parameters, login forms, JSON bodies. Error-based first, then time-based; stop at proof.' },
      { id:'w12', cat:'Injection',      t:'Template injection',                h:'Fields rendered into emails, PDFs and invoices. Try {{7*7}} and ${7*7} and look for 49 in the output.' },
      { id:'w13', cat:'Injection',      t:'SSRF in server-side fetches',       h:'URL import, webhook setup, image-from-URL, PDF renderers. Point at a host you control; never at internal ranges.' },
      { id:'w14', cat:'Injection',      t:'File upload handling',              h:'Extension and content-type bypass, SVG with script, double extensions, filename traversal, where files are served from.' },
      { id:'w15', cat:'Client-side',    t:'CSRF on state-changing requests',   h:'Drop the token, reuse another session token, JSON content-type exceptions, SameSite gaps on top-level GET.' },
      { id:'w16', cat:'Client-side',    t:'Open redirect and host header',     h:'redirect, next, return_to, OAuth redirect_uri, password-reset host. Does an outside host get accepted.' },
      { id:'w17', cat:'Client-side',    t:'CORS misconfiguration',             h:'Send your own Origin on authenticated endpoints; look for reflection with credentials, null origin, prefix and suffix matches.' },
      { id:'w18', cat:'Business logic', t:'Price, quantity and coupon logic',  h:'Negative values, decimals, currency switch, coupon reuse, race on redeem or withdraw. Prove it with your own account.' },
      { id:'w19', cat:'Business logic', t:'Rate limits and enumeration',       h:'OTP, login, reset, invite codes. Count attempts before a block and note whether the block is per account or per IP.' },
      { id:'w20', cat:'Configuration',  t:'Information disclosure',            h:'Stack traces, .git, .env, Actuator and Django debug pages, directory listing, exposed cloud storage.' },
      { id:'w21', cat:'Configuration',  t:'Security headers and clickjacking', h:'frame-ancestors and X-Frame-Options on sensitive pages, CSP quality. Report only where it enables a real action.' }
    ],
    api: [
      { id:'a1',  cat:'Recon',          t:'Get the API contract',                h:'OpenAPI/Swagger, GraphQL introspection if the policy allows it, then diff the documented surface against what the client calls.' },
      { id:'a2',  cat:'Authentication', t:'Token handling',                      h:'JWT alg none and key confusion, kid injection, no expiry, token in URL or logs, refresh token reuse.' },
      { id:'a3',  cat:'Authentication', t:'Scope and expiry enforcement',        h:'A read-only token performing writes, an expired token accepted, a token from another environment accepted.' },
      { id:'a4',  cat:'Access control', t:'Object-level authorization (BOLA)',   h:'Every route with an ID: read, update and delete another object you own on a second account.' },
      { id:'a5',  cat:'Access control', t:'Function-level authorization (BFLA)', h:'Call admin and internal methods with a low-privilege token; try HTTP method swaps on the same route.' },
      { id:'a6',  cat:'Access control', t:'Mass assignment on create and update',h:'Send fields the schema does not document: role, plan, balance, verified, tenantId.' },
      { id:'a7',  cat:'Injection',      t:'Injection in body, path and headers',  h:'SQL, NoSQL operators ($ne, $gt), template syntax, CRLF in headers, path traversal in file parameters.' },
      { id:'a8',  cat:'Business logic', t:'Pagination, export and bulk limits',  h:'Unbounded limit, offset abuse, bulk export of other tenants, expensive queries that are not rate limited.' },
      { id:'a9',  cat:'Business logic', t:'GraphQL specific abuse',              h:'Field-level authorization, batching to bypass rate limits, alias overloading, internal types in the schema.' },
      { id:'a10', cat:'Configuration',  t:'Error and debug leakage',             h:'Verbose stack traces, debug endpoints, old API versions still live, staging hosts reachable.' },
      { id:'a11', cat:'Client-side',    t:'CORS on the API host',                h:'Origin reflection with credentials, wildcard with credentials, trusting any subdomain you can influence.' },
      { id:'a12', cat:'Realtime',       t:'WebSocket and streaming authz',       h:'Auth on connect, channel subscription across tenants, message replay, server trusting a client-supplied user id.' }
    ]
    ,
    wildcard: [
      { id:'d1',  cat:'Recon',         t:'Enumerate subdomains passively',       h:'crt.sh, passive DNS, certificate transparency, GitHub and JS references. Stay inside the wildcard; the apex may be out of scope.' },
      { id:'d2',  cat:'Recon',         t:'Ports and services on in-scope hosts',  h:'Only if the policy allows automated scanning. Otherwise probe the HTTP and HTTPS services by hand.' },
      { id:'d3',  cat:'Takeover',      t:'Subdomain takeover',                    h:'CNAMEs to unclaimed S3, Heroku, GitHub Pages, Azure, Shopify, Surge. A 404 or "no such app" page is the signal; claim nothing without permission.' },
      { id:'d4',  cat:'Takeover',      t:'Dangling DNS records',                  h:'Hosts that resolve to a deleted service, NXDOMAIN inside the zone, records pointing at IPs you can influence.' },
      { id:'d5',  cat:'Configuration', t:'TLS and certificate problems',          h:'Expired certs, hostname mismatch, weak protocols, mixed content on login pages.' },
      { id:'d6',  cat:'Exposure',      t:'Dev, staging and admin hosts',          h:'Look for env prefixes: dev-, test-, staging-, admin-, jenkins-, gitlab-. Check auth before anything else.' },
      { id:'d7',  cat:'Exposure',      t:'Public storage and backups',            h:'S3/GCS/Azure blob listing, backup archives, .git, .env, database dumps served over HTTP.' },
      { id:'d8',  cat:'Exposure',      t:'Directory listing and index files',     h:'Roots with autoindex on, leftover install scripts, phpinfo, server-status.' },
      { id:'d9',  cat:'Client-side',   t:'Secrets in JS across the estate',       h:'Grep bundles and source maps for API keys, internal hostnames and cloud credentials.' },
      { id:'d10', cat:'Client-side',   t:'Cross-subdomain trust',                 h:'CORS trusting any *.domain, session cookies scoped to the parent domain, postMessage without origin checks.' },
      { id:'d11', cat:'Configuration', t:'Email and DNS hygiene',                 h:'SPF, DKIM, DMARC, dangling MX. Only report if the program pays for it and it has a real impact.' },
      { id:'d12', cat:'Recon',         t:'Screenshot and fingerprint',            h:'What is each host running? Note versions, frameworks and login pages as leads for the deeper tests.' }
    ],
    domain: [
      { id:'n1', cat:'Recon',         t:'DNS records in full',              h:'A, AAAA, CNAME, MX, TXT, NS, CAA. Look for records pointing at services that no longer exist.' },
      { id:'n2', cat:'Takeover',      t:'Dangling records and takeover',    h:'Expired service targets, unclaimed buckets, zone delegation to a provider you can register at.' },
      { id:'n3', cat:'Configuration', t:'Zone transfer',                    h:'AXFR against each nameserver; most refuse, note it if one does not.' },
      { id:'n4', cat:'Configuration', t:'TLS configuration',                h:'Protocol versions, ciphers, HSTS, certificate chain and validity.' },
      { id:'n5', cat:'Configuration', t:'Email security posture',           h:'SPF softfail and DMARC none, with a spoofing proof only if the program accepts it.' },
      { id:'n6', cat:'Exposure',      t:'The site on the apex',             h:'Treat the web service on the domain as a web asset and run the web checklist on it.' }
    ],
    mobile: [
      { id:'m1',  cat:'Recon',          t:'Unpack the app',                h:'apktool and jadx for Android, class-dump or a decrypted IPA for iOS. List endpoints, SDKs, keys and feature flags.' },
      { id:'m2',  cat:'Data storage',   t:'Secrets on disk',               h:'SharedPreferences, UserDefaults, plists, SQLite, logcat and console logs, cached screenshots.' },
      { id:'m3',  cat:'Data storage',   t:'Keychain and Keystore use',     h:'Plaintext tokens, backups allowed with sensitive data, files readable on shared storage.' },
      { id:'m4',  cat:'Components',     t:'Exported Android components',   h:'Activities, services, receivers and providers with exported=true that other apps can invoke.' },
      { id:'m5',  cat:'Components',     t:'Deep links and URL schemes',    h:'Unvalidated parameters, a token in a link, links that open authenticated screens or change state.' },
      { id:'m6',  cat:'Network',        t:'Transport security',            h:'Certificate pinning present, cleartext allowed, does a proxy with a custom CA see the traffic.' },
      { id:'m7',  cat:'Network',        t:'WebView configuration',         h:'JS bridge exposure, file:// access, loading URLs from intent extras, addJavascriptInterface.' },
      { id:'m8',  cat:'Authentication', t:'Biometric and local auth',      h:'Can the local lock be bypassed, is the token readable while locked, is auth checked client-side only.' },
      { id:'m9',  cat:'Authentication', t:'Logout and token lifetime',     h:'Does logout invalidate the token server-side, are refresh tokens reused across devices.' },
      { id:'m10', cat:'Hardening',      t:'Debuggable and tamper flags',   h:'android:debuggable, backup flag, root and jailbreak detection, anti-tamper. Report only what the policy accepts.' },
      { id:'m11', cat:'Data storage',   t:'Screenshots and clipboard',     h:'Sensitive screens without FLAG_SECURE, passwords left on the clipboard, keyboard cache.' },
      { id:'m12', cat:'Business logic', t:'Client-trusted values',         h:'Prices, limits, roles and entitlements decided on the device and accepted by the API unchanged.' }
    ],
    desktop: [
      { id:'k1', cat:'Recon',          t:'Inspect the installed client',    h:'Unpack Electron asar, decompile .NET or Java, run strings. Collect endpoints, update URLs and embedded keys.' },
      { id:'k2', cat:'Updates',        t:'Update mechanism',                h:'Unsigned or HTTP updates, a signature check that can be skipped, an update manifest you can influence.' },
      { id:'k3', cat:'Local',          t:'Files, config and permissions',   h:'Tokens in plaintext config, world-readable install directory, writable binaries.' },
      { id:'k4', cat:'Local',          t:'IPC and embedded browser',        h:'Electron nodeIntegration, exposed ipcRenderer, preload bridging, contextIsolation off.' },
      { id:'k5', cat:'Local',          t:'Local services and debug ports',  h:'A local HTTP server or CDP/devtools port listening on localhost without auth.' },
      { id:'k6', cat:'Local',          t:'Protocol handlers and file types',h:'A custom URL scheme or file association that runs code or opens authenticated views.' },
      { id:'k7', cat:'Authentication', t:'Login and token storage',         h:'OAuth callback handling, refresh tokens on disk, session surviving logout.' },
      { id:'k8', cat:'Business logic', t:'Client-side enforcement',         h:'Licence, plan or feature limits enforced only in the UI.' }
    ],
    source: [
      { id:'s1', cat:'Recon',          t:'Map the codebase',              h:'Entry points, auth middleware, data layer, every place user input reaches a sink.' },
      { id:'s2', cat:'Secrets',        t:'Secrets in history and config', h:'git log -p, CI files, .env examples, hardcoded keys and tokens that still work.' },
      { id:'s3', cat:'Dependencies',   t:'Vulnerable dependencies',       h:'Known CVEs in the lockfile; report only if the vulnerable path is reachable and the policy covers it.' },
      { id:'s4', cat:'Access control', t:'Missing authorization checks',  h:'Handlers that read an object by ID without an ownership check; compare with the tests that exist.' },
      { id:'s5', cat:'Injection',      t:'Dangerous sinks',               h:'Query building, template rendering, shell calls, deserialization, path joins, archive extraction.' },
      { id:'s6', cat:'CI/CD',          t:'Workflow injection',            h:'pull_request_target with a checkout of untrusted code, secrets echoed in logs, self-hosted runners.' },
      { id:'s7', cat:'Crypto',         t:'Cryptography',                  h:'Hardcoded keys, weak RNG, ECB mode, custom crypto, predictable reset tokens.' },
      { id:'s8', cat:'Logic',          t:'Race conditions',               h:'TOCTOU on file operations, double spend, concurrent updates to the same row.' }
    ],
    host: [
      { id:'h1', cat:'Recon',          t:'Identify exposed services',      h:'Banner, TLS cert and HTTP headers on each open port. Only scan ports if the policy allows it.' },
      { id:'h2', cat:'Exposure',       t:'Management interfaces',          h:'Admin panels, databases, caches, CI runners, dashboards reachable without a network boundary.' },
      { id:'h3', cat:'Authentication', t:'Default and empty credentials',  h:'Known defaults on management software; try only the ones the policy allows.' },
      { id:'h4', cat:'Configuration',  t:'Outdated software',              h:'Versions with public CVEs that are reachable and exploitable without harm.' },
      { id:'h5', cat:'Configuration',  t:'TLS and certificates',           h:'Expired, self-signed, weak protocols, SNI mismatch.' },
      { id:'h6', cat:'Exposure',       t:'Unauthenticated endpoints',      h:'/metrics, /health, /debug/pprof, /actuator, /server-status and the data they return.' },
      { id:'h7', cat:'Injection',      t:'Input handling of the service',  h:'If the service itself is in scope, test its own parameters with the same discipline as a web app.' },
      { id:'h8', cat:'Configuration',  t:'Open proxies and relays',        h:'Open SMTP relay, open proxy, exposed Docker API, unauthenticated Redis or Elasticsearch.' }
    ],
    other: [
      { id:'o1', cat:'Recon',   t:'Describe the asset precisely',      h:'What is it, where does it run, who can reach it, what does the program say is allowed on it.' },
      { id:'o2', cat:'Scope',   t:'Confirm the rules for this asset',  h:'Ask the program before testing anything ambiguous. A wrong assumption here is the expensive kind.' },
      { id:'o3', cat:'Testing', t:'Apply the closest checklist',       h:'Pick the type that matches best (web, API, mobile, host) and work that list.' }
    ]
  };

  var STATUSES = [
    { id:'todo',    label:'Not tested' },
    { id:'testing', label:'Testing' },
    { id:'clean',   label:'Tested, clean' },
    { id:'finding', label:'Finding' },
    { id:'blocked', label:'Blocked' },
    { id:'na',      label:'Not applicable' }
  ];

  var POLICY_RULES = [
    { id:'p1',  t:'I read the whole policy and the scope list', d:'Not the summary card. The full policy page, including the banned techniques.' },
    { id:'p2',  t:'Every asset I test is explicitly in scope', d:'If it is not on the list, it is out. Named in chat is not in scope.' },
    { id:'p3',  t:'Automated scanning is allowed, or I am not using it', d:'Many programs ban scanners outright. Manual testing is the default.' },
    { id:'p4',  t:'I stay inside the rate limits the policy sets', d:'No load, no fuzzing at scale, no DoS, even as a test.' },
    { id:'p5',  t:'I only touch accounts and data I created', d:'Two accounts of your own cover most authorization bugs.' },
    { id:'p6',  t:'No social engineering, phishing or physical access', d:'Unless the program runs a separate, opt-in track for it.' },
    { id:'p7',  t:'I stop at the minimum proof', d:'One record, one screenshot. No exfiltration, no changes beyond the PoC, no persistence.' },
    { id:'p8',  t:'If I reach real user data, I stop and report it', d:'Immediately, with what happened, before anything else.' },
    { id:'p9',  t:'I keep it private until disclosure is allowed', d:'No public writeups, no tweets, no sharing with friends.' },
    { id:'p10', t:'I know how to report and what is excluded', d:'Out-of-scope bug classes, known issues, duplicate rules and the safe-harbour terms.' }
  ];

  /* Vulnerability presets: default CVSS 3.1 base vectors and remediation text. */
  var VULN_TYPES = [
    { id:'xss-stored', label:'Stored XSS', cat:'Injection', cvss:'AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N',
      rem:'Encode output for its context (HTML, attribute, URL, JS), sanitise rich text against an allow-list on the server, and add a Content-Security-Policy that blocks inline script.' },
    { id:'xss-reflected', label:'Reflected XSS', cat:'Injection', cvss:'AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N',
      rem:'Context-aware output encoding on every reflected value, plus a strict CSP. Do not rely on input filtering alone.' },
    { id:'sqli', label:'SQL injection', cat:'Injection', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
      rem:'Use parameterised queries for every value, remove string concatenation from query building, and give the application a least-privilege database account.' },
    { id:'idor', label:'IDOR / broken object authorization', cat:'Access control', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N',
      rem:'Authorise every object access on the server against the authenticated principal. Unguessable IDs are a second layer, never the first.' },
    { id:'priv-esc', label:'Privilege escalation', cat:'Access control', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
      rem:'Check authorization server-side for each privileged action, and allow-list the fields a client may set so role and ownership cannot be assigned by the request.' },
    { id:'auth-bypass', label:'Authentication bypass', cat:'Authentication', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
      rem:'Enforce authentication in one server-side middleware, fail closed, and never trust client-side state to decide who the user is.' },
    { id:'ssrf', label:'Server-side request forgery', cat:'Injection', cvss:'AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:L/A:N',
      rem:'Allow-list outbound destinations, resolve and reject private and link-local ranges after DNS, block redirects into them, and run fetchers in a network segment with no internal reach.' },
    { id:'csrf', label:'CSRF', cat:'Client-side', cvss:'AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:N',
      rem:'Require a per-session anti-CSRF token on state-changing requests, and set session cookies SameSite=Lax or Strict.' },
    { id:'open-redirect', label:'Open redirect', cat:'Client-side', cvss:'AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:N/A:N',
      rem:'Accept only relative paths or an allow-list of destinations, and reject anything with a scheme or a leading double slash.' },
    { id:'takeover', label:'Subdomain takeover', cat:'Configuration', cvss:'AV:N/AC:L/PR:N/UI:N/S:C/C:L/I:L/A:N',
      rem:'Remove the dangling DNS record or re-claim the service, and add a periodic check for records pointing at unclaimed third-party targets.' },
    { id:'info-disc', label:'Information disclosure', cat:'Configuration', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N',
      rem:'Turn off debug and verbose errors in production, remove leftover files and version control data from the web root, and restrict storage listings.' },
    { id:'rate-limit', label:'Missing rate limit / brute force', cat:'Business logic', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N',
      rem:'Rate limit per account and per IP on OTP, login and reset endpoints, add exponential backoff and lockout, and cap attempts per code.' },
    { id:'logic', label:'Business logic flaw', cat:'Business logic', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:N',
      rem:'Validate amounts, quantities and state transitions on the server, and make redeem and checkout steps idempotent and transactional.' },
    { id:'upload-rce', label:'File upload to code execution', cat:'Injection', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
      rem:'Validate type by content rather than extension, store uploads outside the web root or in object storage, serve them with a fixed content type, and never execute them.' },
    { id:'graphql-authz', label:'GraphQL authorization gap', cat:'Access control', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N',
      rem:'Authorise each field and mutation on the server, disable introspection in production if the policy allows, and cap query depth and batching.' },
    { id:'host-header', label:'Host header injection', cat:'Client-side', cvss:'AV:N/AC:L/PR:N/UI:R/S:U/C:L/I:L/A:N',
      rem:'Build absolute URLs from a configured canonical host, never from the request Host header, and validate it against an allow-list.' },
    { id:'secrets', label:'Exposed secret / API key', cat:'Configuration', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N',
      rem:'Remove the secret from client bundles and history, rotate it, and keep server-side credentials out of anything a browser can download.' },
    { id:'mobile-storage', label:'Insecure mobile data storage', cat:'Data storage', cvss:'AV:P/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N',
      rem:'Store tokens in the Keychain or Keystore, disable backups of sensitive files, and clear caches and clipboard on logout.' },
    { id:'mobile-export', label:'Exported mobile component', cat:'Components', cvss:'AV:L/AC:L/PR:N/UI:N/S:U/C:H/I:L/A:N',
      rem:'Set exported=false unless another app must call it, and require a permission or signature check on every exported entry point.' },
    { id:'default-creds', label:'Default credentials', cat:'Authentication', cvss:'AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
      rem:'Remove default accounts, force a credential change on first login, and restrict the management interface to a trusted network.' },
    { id:'other', label:'Other / describe it yourself', cat:'Other', cvss:'AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:N',
      rem:'Describe the fix in your own words: what the code should check, and where.' }
  ];

  global.WBData = {
    ASSET_TYPES: ASSET_TYPES,
    CHECKS: CHECKS,
    STATUSES: STATUSES,
    POLICY_RULES: POLICY_RULES,
    VULN_TYPES: VULN_TYPES
  };
})(window);
