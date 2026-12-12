/* Workbench UI localisation: English source strings → Arabic. The report itself stays English. */
(function (global) {
  'use strict';
  var AR = {
    /* chrome */
    'Scope in. Test plan, findings and report out.': 'الـ scope جوّه. خطة شغل، ثغرات، وتقرير برّه.',
    'No program yet': 'مفيش برنامج لسه',
    'Active program': 'البرنامج الحالي',
    'Data and backups': 'البيانات والنسخ',
    'Program': 'البرنامج', 'Scope': 'الـ Scope', 'Findings': 'الثغرات', 'Report': 'التقرير',
    'Saved': 'محفوظ', 'Saving': 'بيتحفظ', 'Not saved': 'مش بيتحفظ',
    'Export backup (.json)': 'نزّل نسخة (.json)',
    'Import backup': 'ارجع نسخة',
    'Load demo program': 'حمّل برنامج تجريبي',
    'Erase everything': 'امسح كل حاجة',
    'Everything is stored in this browser only.': 'كل حاجة متخزنة في المتصفح ده بس.',

    /* empty state */
    'Turn a scope list into a plan you can work.': 'حوّل ليستة الـ scope لخطة شغل تمشي عليها.',
    'Paste a bug bounty program link and its scope. Workbench breaks the scope into assets, gives each asset type the tests that matter, tracks what you tried, and writes the report when you find something.':
      'حط لينك البرنامج والـ scope بتاعه. Workbench يقسمهم أصول، ويدّي كل نوع الاختبارات اللي تفرق، ويسجّل اللي جرّبته، ويكتب التقرير لما تلاقي حاجة.',
    'Add a program': 'ضيف برنامج',
    'Load a demo program': 'حمّل برنامج تجريبي',
    'Paste the scope': 'حط الـ scope',
    'One asset per line, straight from the program page. Workbench sorts them into web, API, mobile, DNS and the rest.':
      'أصل في كل سطر، زي ما هو في صفحة البرنامج. Workbench يرتبهم ويب و API وموبايل و DNS والباقي.',
    'Work the checklist': 'اشتغل على التشيك ليست',
    'Each asset gets the tests that fit its type, with a short note on how to approach each one.':
      'كل أصل بياخد الاختبارات اللي تناسب نوعه، ومعاها سطر بيقولك تبدأ إزاي.',
    'Write the report': 'اكتب التقرير',
    'Log the finding, score it with CVSS, and generate a writeup you can paste into the submission form.':
      'سجّل الثغرة، احسبها بـ CVSS، وطلّع تقرير جاهز تلزقه في فورم التقديم.',
    'Everything stays in this browser. Nothing is uploaded, and Workbench never touches an asset.':
      'كل حاجة بتفضل في المتصفح ده. مفيش حاجة بتترفع، و Workbench مش بيلمس أي أصل.',

    /* program tab */
    'Assets': 'الأصول', 'Checklist done': 'خلص من التشيك ليست', 'Rules read': 'قواعد مقروءة',
    'Where the scope lives. The link is for you, Workbench does not open it.':
      'مكان الـ scope. اللينك ليك انت، Workbench مش بيفتحه.',
    'New program': 'برنامج جديد',
    'Program name': 'اسم البرنامج', 'Program link': 'لينك البرنامج',
    'Paste the program URL and the platform is detected for you.': 'حط لينك البرنامج والمنصة بتتعرف لوحدها.',
    'Detected platform: ': 'المنصة: ',
    'Copy the in-scope list from the policy page. One asset per line; an “out of scope” heading is picked up too.':
      'انقل ليستة الـ in scope من صفحة الـ policy. أصل في كل سطر، وعنوان "out of scope" بيتقرا لوحده.',
    'Scope list': 'ليستة الـ Scope',
    'Build the plan': 'اعمل الخطة',
    'Nothing parsed yet': 'لسه مفيش حاجة اتقرأت',
    'Out of scope — never touch': 'خارج الـ scope — متلمسهاش',
    'Policy notes for yourself': 'ملاحظاتك عن الـ policy',
    'Rules before you test': 'قواعد قبل ما تبدأ',
    'Tick these once per program. They are the difference between a paid report and a banned account.':
      'علّم عليهم مرة لكل برنامج. الفرق بين تقرير مدفوع وحساب مقفول.',

    /* scope tab */
    'Left to test': 'باقي تختبره',
    'Filter assets': 'فلتر الأصول', 'All assets': 'كل الأصول', 'Not finished': 'لسه مخلصش',
    'Has findings': 'فيه ثغرات', 'Finished': 'خلص',
    'Expand all': 'افتح الكل', 'Collapse': 'اقفل الكل',
    'No assets yet': 'لسه مفيش أصول',
    'Paste the scope on the Program tab and press “Build the plan”.': 'حط الـ scope في تاب البرنامج وادوس "اعمل الخطة".',
    'Nothing matches': 'مفيش حاجة مطابقة', 'Clear the filter to see every asset.': 'شيل الفلتر تشوف كل الأصول.',
    'Asset type': 'نوع الأصل', 'Note about this asset': 'ملاحظة عن الأصل', 'Remove': 'شيل',
    'Not tested': 'متجربش', 'Testing': 'بجربه', 'Tested, clean': 'جربته ونضيف',
    'Finding': 'ثغرة', 'Blocked': 'متوقف', 'Not applicable': 'مش منطبق',
    '+ note': '+ ملاحظة', 'Note ✓': 'ملاحظة ✓',
    'Checks that run in this tab': 'فحوصات بتشتغل هنا',
    'Run checks': 'شغّل الفحوصات', 'Running…': 'بيشتغل…',
    'Certificate transparency (crt.sh, hostsearch as fallback), DNS and CNAME resolution (dns.google) and takeover fingerprinting. Public APIs, no install, nothing leaves this tab.':
      'شهادات SSL (crt.sh، و hostsearch كبديل)، و DNS و CNAME (dns.google)، ومطابقة بصمات الـ takeover. APIs عامة، مفيش تنزيل، ومفيش حاجة بتطلع من التاب.',
    'Everything in the command sheet below runs on your machine, not here: subfinder, httpx, ffuf, nuclei, nmap.':
      'كل حاجة في ورقة الأوامر تحت بتشتغل على جهازك مش هنا: subfinder, httpx, ffuf, nuclei, nmap.',
    'Commands to run': 'أوامر تشغّلها', 'Paste tool output': 'الزق ناتج الأداة',
    'Read the output': 'اقرا الناتج', 'Clear leads': 'امسح الترشيحات',
    'Accept': 'اعتمد', 'Dismiss': 'ارفض', 'in findings': 'في الثغرات', 'dismissed': 'مرفوض',
    'Passive': 'سلبي', 'Active': 'نشط', 'Intrusive': 'عدواني',
    'Reads public data. Safe to run.': 'بيقرا بيانات عامة. آمن.',
    'Sends probes to the target. Only if the policy allows it.': 'بيبعت طلبات للهدف. بس لو الـ policy تسمح.',
    'Can change data or draw attention. Confirm the policy first.': 'ممكن يغيّر بيانات أو يلفت نظر. اتأكد من الـ policy الأول.',
    'Look for: ': 'دوّر على: ',
    'Copy': 'انسخ', 'Command copied.': 'الأمر اتنسخ.',
    'Run these on your own machine. TARGET is this asset: ': 'شغّلهم على جهازك. TARGET هو الأصل ده: ',
    'Passive first, always.': 'السلبي الأول دايمًا.',
    'Paste the raw output of any command above. It reads subdomains, live hosts, takeover pages, exposed paths, open ports and nuclei hits into candidate leads. Nothing leaves this browser.':
      'الزق ناتج أي أمر من اللي فوق. بيقرا السبردومينات، الهوستات الشغالة، صفحات الـ takeover، المسارات المكشوفة، البورتات، ونتايج nuclei ويحوّلها لترشيحات. مفيش حاجة بتطلع من المتصفح.',

    /* findings */
    'Critical + high': 'خطير + عالي', 'In triage': 'تحت المراجعة', 'Resolved': 'اتقفلت',
    'New finding': 'ثغرة جديدة', 'Untitled finding': 'ثغرة بدون عنوان', 'no asset': 'مفيش أصل',
    'Draft': 'مسودة', 'Ready to submit': 'جاهزة للتقديم', 'Submitted': 'اتقدمت',
    'Triaged': 'اتفرزت', 'Resolved / paid': 'اتقفلت / اتدفعت', 'Duplicate': 'مكررة',
    'Informative / N/A': 'معلوماتية / مش منطبقة',
    'No findings yet': 'لسه مفيش ثغرات',
    'A finding starts as a draft, gets a CVSS score, and turns into a report when you are ready to submit.':
      'الثغرة بتبدأ مسودة، بتاخد درجة CVSS، وتبقى تقرير لما تجهز تقدّمها.',

    /* sheet */
    'Title': 'العنوان', 'Affected asset': 'الأصل المصاب', 'Status': 'الحالة',
    'Vulnerability type — sets the score and the fix': 'نوع الثغرة — بيحدد الدرجة والإصلاح',
    'CVSS 3.1 base score': 'درجة CVSS 3.1',
    'Or paste a vector: CVSS:3.1/AV:N/AC:L/...': 'أو الزق الفيكتور: CVSS:3.1/AV:N/AC:L/...',
    'Summary': 'الملخص', 'Steps to reproduce': 'خطوات التكرار', 'Impact': 'الأثر',
    'Remediation': 'الإصلاح', 'Evidence and proof of concept': 'الدليل وإثبات المفهوم',
    'Ask the assistant': 'اسأل المساعد',
    'Suggest severity': 'اقترح الشدة', 'Tighten the summary': 'قصّر الملخص',
    'Clean up the steps': 'رتّب الخطوات', 'Write the impact': 'اكتب الأثر',
    'Needs a free Gemini key, set on the Report tab. Everything else works without it.':
      'محتاج مفتاح Gemini مجاني، بيتحط في تاب التقرير. كل حاجة تانية شغالة من غيره.',
    'Delete': 'امسح', 'Open report': 'افتح التقرير', 'Done': 'تمام',
    'What the flaw is, where it lives, and why it matters. Three sentences a triager can read without context.':
      'الثغرة إيه، فين، وليه مهمة. تلات جمل يقدر أي حد يفهمها من غير سياق.',
    'What an attacker gets: whose data, how much of it, and what it costs the business.':
      'المهاجم بياخد إيه: بيانات مين، قد إيه، وبتكلف الشركة إيه.',
    'The fix, specifically enough for an engineer to act on.': 'الإصلاح، بشكل واضح يكفي المهندس يتصرف.',
    'The raw request and response, the account you used, screenshot names. No real user data.':
      'الريكوست والريسبونس، الحساب اللي استخدمته، أسماء الصور. بدون بيانات مستخدمين حقيقية.',

    /* report */
    'Submission writeup': 'نص التقديم', 'Download .md': 'نزّل .md',
    'Before you submit': 'قبل ما تقدّم',
    'Nothing to report yet': 'لسه مفيش حاجة تتقدم',
    'Add a finding on the Findings tab and the writeup appears here, ready to paste into the program\'s submission form.':
      'ضيف ثغرة في تاب الثغرات، والتقرير هيظهر هنا جاهز تلزقه في فورم التقديم.',
    'Assistant': 'المساعد',
    'Optional. Helps write the report, tighten a summary and sanity-check a severity.':
      'اختياري. بيساعدك تكتب التقرير، تقصّر الملخص، وتتأكد من الشدة.',
    'Key saved': 'المفتاح محفوظ', 'No key': 'مفيش مفتاح',
    'Get a free key.': 'هات مفتاح مجاني.',
    'Replace key': 'غيّر المفتاح', 'Gemini API key': 'مفتاح Gemini', 'Model': 'الموديل',
    'Save key': 'احفظ المفتاح', 'Remove key': 'شيل المفتاح',
    'On the selected finding': 'على الثغرة المختارة',
    'Draft the writeup': 'اكتب مسودة التقرير', 'Check the severity': 'راجع الشدة',
    'Assistant output': 'ناتج المساعد', 'Clear': 'امسح', 'Undo': 'تراجع',
    'Reproduced twice from a clean session': 'كررتها مرتين من جلسة نضيفة',
    'Used two accounts I created, never another person\'s': 'استخدمت حسابين أنا عملتهم، مش حساب حد تاني',
    'Evidence contains only my own data': 'الدليل فيه بياناتي أنا بس',
    'No out-of-scope asset and no third-party service touched': 'مفيش أصل خارج الـ scope ولا خدمة طرف تالت اتلمست',
    'Raw request and response pasted, secrets masked': 'الريكوست والريسبونس ملزوقين، والأسرار متشالة',
    'Impact written in business terms, not just the payload': 'الأثر مكتوب بلغة البيزنس مش البايلود بس',
    'Remediation specific enough for an engineer to act on': 'الإصلاح واضح كفاية للمهندس',
    'Checked the program\'s excluded bug classes before submitting': 'راجعت أنواع الثغرات المستثناة قبل التقديم',
    'The assistant only rewrites what you give it. It is told not to invent evidence, but read every line before you submit: a report you did not check is worse than no report.':
      'المساعد بيعيد صياغة اللي انت كتبته بس. متقولّوش يخترع دليل، بس اقرا كل سطر قبل التقديم: تقرير مش متراجع أسوأ من مفيش تقرير.',

    /* asset types */
    'Web app': 'تطبيق ويب', 'API': 'API', 'Wildcard domain': 'دومين wildcard', 'Domain': 'دومين',
    'Mobile app': 'تطبيق موبايل', 'Desktop app': 'تطبيق ديسكتوب', 'Source code': 'كود مصدري',
    'Host / IP': 'هوست / IP', 'Other': 'أخرى', 'Other asset': 'أصل آخر',

    /* categories */
    'Recon': 'استطلاع', 'Authentication': 'مصادقة', 'Session': 'الجلسة', 'Access control': 'الصلاحيات',
    'Injection': 'حقن', 'Client-side': 'ناحية العميل', 'Business logic': 'منطق العمل',
    'Configuration': 'إعدادات', 'Takeover': 'استحواذ', 'Exposure': 'تعرّض', 'Data storage': 'تخزين البيانات',
    'Components': 'المكونات', 'Network': 'الشبكة', 'Hardening': 'تقوية', 'Updates': 'التحديثات',
    'Local': 'محلي', 'Secrets': 'أسرار', 'Dependencies': 'مكتبات', 'CI/CD': 'CI/CD', 'Crypto': 'تشفير',
    'Logic': 'منطق', 'Testing': 'اختبار', 'Realtime': 'لحظي',

    /* policy rules */
    'I read the whole policy and the scope list': 'قرأت الـ policy كلها وليستة الـ scope',
    'Not the summary card. The full policy page, including the banned techniques.':
      'مش الكارت المختصر. صفحة الـ policy كاملة، ومعاها التقنيات الممنوعة.',
    'Every asset I test is explicitly in scope': 'كل أصل بختبره مكتوب صريح إنه in scope',
    'If it is not on the list, it is out. Named in chat is not in scope.':
      'اللي مش في الليستة يبقى برّه. الاسم في الشات مش scope.',
    'Automated scanning is allowed, or I am not using it': 'المسح الآلي مسموح، أو أنا مش بستخدمه',
    'Many programs ban scanners outright. Manual testing is the default.': 'برامج كتير بتمنع السكانر. الشغل اليدوي هو الأساس.',
    'I stay inside the rate limits the policy sets': 'ملتزم بحدود المعدل اللي الـ policy حطتها',
    'No load, no fuzzing at scale, no DoS, even as a test.': 'مفيش حمل، مفيش فازينج بالجملة، مفيش DoS حتى كتجربة.',
    'I only touch accounts and data I created': 'بلمس حسابات وبيانات أنا عملتها بس',
    'Two accounts of your own cover most authorization bugs.': 'حسابين بتوعك بيغطوا معظم ثغرات الصلاحيات.',
    'No social engineering, phishing or physical access': 'مفيش هندسة اجتماعية ولا تصيّد ولا وصول مادي',
    'Unless the program runs a separate, opt-in track for it.': 'إلا لو البرنامج عامل مسار منفصل اختياري لكده.',
    'I stop at the minimum proof': 'بقف عند أقل دليل',
    'One record, one screenshot. No exfiltration, no changes beyond the PoC, no persistence.':
      'سجل واحد، صورة واحدة. مفيش سحب بيانات، مفيش تغييرات بره الـ PoC، مفيش بقاء.',
    'If I reach real user data, I stop and report it': 'لو وصلت لبيانات مستخدمين حقيقية، بقف وأبلغ',
    'Immediately, with what happened, before anything else.': 'فورًا، ومعايا اللي حصل، قبل أي حاجة.',
    'I keep it private until disclosure is allowed': 'بخليها سرية لحد ما الإفصاح يسمح',
    'No public writeups, no tweets, no sharing with friends.': 'مفيش مقالات عامة، مفيش توييت، مفيش مشاركة مع أصحابي.',
    'I know how to report and what is excluded': 'عارف أقدّم إزاي وإيه المستثنى',
    'Out-of-scope bug classes, known issues, duplicate rules and the safe-harbour terms.':
      'أنواع الثغرات المستثناة، المشاكل المعروفة، قواعد التكرار، وشروط الحماية القانونية.',

    /* vulnerability presets */
    'Stored XSS': 'XSS مخزّن', 'Reflected XSS': 'XSS منعكس', 'SQL injection': 'حقن SQL',
    'IDOR / broken object authorization': 'IDOR / صلاحيات كائن مكسورة', 'Privilege escalation': 'رفع صلاحيات',
    'Authentication bypass': 'تخطي المصادقة', 'Server-side request forgery': 'SSRF',
    'CSRF': 'CSRF', 'Open redirect': 'تحويل مفتوح', 'Subdomain takeover': 'استحواذ ساب دومين',
    'Information disclosure': 'كشف معلومات', 'Missing rate limit / brute force': 'مفيش حد للمحاولات',
    'Business logic flaw': 'خلل منطق عمل', 'File upload to code execution': 'رفع ملف لتنفيذ كود',
    'GraphQL authorization gap': 'ثغرة صلاحيات GraphQL', 'Host header injection': 'حقن Host header',
    'Exposed secret / API key': 'سر أو مفتاح مكشوف', 'Insecure mobile data storage': 'تخزين غير آمن على الموبايل',
    'Exported mobile component': 'مكوّن موبايل مكشوف', 'Default credentials': 'بيانات دخول افتراضية',
    'Other / describe it yourself': 'أخرى / اوصفها بنفسك',

    /* toasts and misc */
    'Backup downloaded. The assistant key is not in it.': 'النسخة نزلت. مفتاح المساعد مش جواها.',
    'Key saved in this browser.': 'المفتاح اتحفظ في المتصفح ده.',
    'Key removed.': 'المفتاح اتشال.',
    'Backup restored.': 'النسخة رجعت.',
    'That file is not a Workbench backup.': 'الملف ده مش نسخة Workbench.',
    'Erase everything?': 'تمسح كل حاجة؟',
    'Every program, checklist and finding in this browser is deleted. Export a backup first if you want to keep it.':
      'كل برنامج وتشيك ليست وثغرة في المتصفح ده هيتشالوا. نزّل نسخة الأول لو عايز تحتفظ بحاجة.',
    'Erase': 'امسح', 'Cancel': 'إلغاء', 'Delete this finding?': 'تمسح الثغرة دي؟',
    'The writeup and its checklist go with it.': 'التقرير والتشيك ليست بتاعها هيمشوا معاها.',
    'Paste the scope list first.': 'الزق ليستة الـ scope الأول.',
    'Add a finding first.': 'ضيف ثغرة الأول.',
    'Add a free Gemini key below first.': 'حط مفتاح Gemini المجاني تحت الأول.',
    'Report copied.': 'التقرير اتنسخ.',
    'Asset removed.': 'الأصل اتشال.',
    'Finding deleted.': 'الثغرة اتشالت.',
    'This browser refused to save. Export a backup before closing.': 'المتصفح رفض يحفظ. نزّل نسخة قبل ما تقفل.',
    'Paste the key first.': 'الزق المفتاح الأول.',
    'Vector applied.': 'الفيكتور اتطبق.'
  };

  var SKIP = 'pre.md, .cmd-code, code.k, .asset-raw, .cand-v, .cvss-vec, #md-out, #ai-out, .mono';
  var lang = 'en';

  function t(s) { return lang === 'ar' ? (AR[s] || s) : s; }

  function localize(root) {
    if (lang !== 'ar') return;
    root = root || document.body;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        var s = n.nodeValue.trim();
        if (!s || !AR[s]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var s = node.nodeValue, key = s.trim();
      node.nodeValue = s.replace(key, AR[key]);
    });
    Array.prototype.forEach.call(root.querySelectorAll('[placeholder]'), function (el) {
      var k = el.getAttribute('placeholder');
      if (AR[k]) el.setAttribute('placeholder', AR[k]);
    });
    Array.prototype.forEach.call(root.querySelectorAll('[aria-label]'), function (el) {
      var k = el.getAttribute('aria-label');
      if (AR[k]) el.setAttribute('aria-label', AR[k]);
    });
  }

  function apply(l) {
    lang = (l === 'ar') ? 'ar' : 'en';
    var dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
    if (document.body) document.body.setAttribute('dir', dir);
    try { localStorage.setItem('bbw.lang', lang); } catch (e) { }
    try { window.scrollTo(0, 0); document.documentElement.scrollLeft = 0; } catch (e) { }
  }
  function current() { return lang; }
  function stored() { try { return localStorage.getItem('bbw.lang') || 'en'; } catch (e) { return 'en'; } }

  global.WBI18N = { t: t, localize: localize, apply: apply, current: current, stored: stored, AR: AR };
})(window);
