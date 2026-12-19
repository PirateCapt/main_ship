/* PirateCapt landing page: bahasa (ID/EN), tema terang/gelap, menu mobile, dan form.
 * File ini juga dipakai Astro saat build untuk menulis teks bahasa Indonesia ke HTML,
 * jadi semua teks ada di satu tempat: objek `copy` di bawah. */

/* ---------- Placeholder yang harus diisi sebelum launch ---------- */
export const CONFIG = {
  trialDays: '[X]', // lama masa coba gratis, contoh: '7'
  price: '[HARGA]', // harga per bulan tanpa "Rp", contoh: '29.000'
};

/* ---------- Semua teks halaman ---------- */
export const copy = {
  id: {
    'meta.title': 'PirateCapt · Pegang kemudi, fokus ke hari ini dulu',
    'meta.desc': 'PirateCapt bantu lo kenali diri, tentuin pulau tujuan 5 tahun, dan fokus ke yang penting tiap hari. Coba gratis {days} hari.',
    'skip': 'Langsung ke konten',

    'nav.how': 'Cara berlayar',
    'nav.price': 'Harga',
    'nav.faq': 'FAQ',
    'nav.cta': 'Jadi Kapten',
    'nav.menuOpen': 'Buka menu',
    'nav.menuClose': 'Tutup menu',
    'nav.trial': 'Gratis {days} hari · Batalin kapan aja',

    'hero.eyebrow': 'Buat kapten yang udah capek ngebut',
    'hero.h1': 'Hidup gak harus ngebut terus. Pegang kemudi, fokus ke hari ini dulu.',
    'hero.sub': 'PirateCapt bantu lo kenali diri, tentuin pulau tujuan, lalu berlayar pelan-pelan tiap hari. Ringan, seru, dan gak bikin tambah capek.',
    'hero.cta': 'Jadi Kapten Sekarang',
    'hero.cta2': 'Lihat cara berlayar',
    'hero.micro': 'Gratis {days} hari · Setup 5 menit · Batalin kapan aja',
    'hero.illo': 'Ilustrasi komik: kapten santai di dek kapal kecil, minum kopi, laut tenang',

    'mock.label': 'Contoh tampilan aplikasi PirateCapt',
    'mock.title': 'Quest Log · Jumat',
    'mock.q1': 'Kirim CV ke 2 perusahaan',
    'mock.q2': 'Jalan sore 20 menit',
    'mock.q3': 'Baca 10 halaman',
    'mock.done': 'Minggu ini udah 7 quest beres',
    'mock.checked': 'selesai',
    'mock.open': 'belum',

    'problem.eyebrow': 'Kenal sama perasaan ini?',
    'problem.h2': 'Tiap hari sibuk berlayar, tapi kok gak nyampe-nyampe',
    'problem.c1': 'To-do list numpuk kayak muatan kapal, yang beres itu-itu aja.',
    'problem.c2': 'Udah capek duluan sebelum angkat jangkar.',
    'problem.c3': 'Ditanya 5 tahun lagi mau berlabuh di mana, bingung.',
    'problem.close': 'Masalahnya jarang di niat. Biasanya karena terlalu banyak yang dikejar sekaligus, dan belum punya peta mau ke mana.',

    'edu.eyebrow': 'Bekal sebelum berlayar',
    'edu.h2': '3 ide sederhana yang ngubah cara kita jalanin hari',
    'edu.c1t': 'Waktu itu terbatas',
    'edu.c1': 'Rata-rata hidup manusia sekitar 4.000 minggu. Bukan buat bikin panik, tapi biar kita milih yang beneran penting.',
    'edu.c2t': 'Kenali ritme energi lo',
    'edu.c2': 'Ada yang tajam pagi, ada yang nyala malam. Kerjain hal penting di jam terbaik lo.',
    'edu.c3t': 'Hari ini aja dulu',
    'edu.c3': 'Gak ada kapten yang nyampe pulau dalam sehari. Yang penting, hari ini kapal lo tetap jalan.',
    'edu.caption': 'Diambil dari buku The Limit Breakers.',

    'how.eyebrow': 'Cara berlayar',
    'how.h2': '3 langkah, gak ribet',
    'how.step': 'Langkah',
    'how.s1t': 'Peta Kapten',
    'how.s1': 'Cek minggu hidup lo, kenali tipe energi lo, dan tentuin pulau tujuan 5 tahun dari template.',
    'how.s1illo': 'Ilustrasi komik: peta menuju pulau tujuan',
    'how.s2t': 'Quest Log',
    'how.s2': 'Tiap pagi, pilih quest yang paling penting hari ini. Sisanya boleh nunggu di dek.',
    'how.s2illo': 'Ilustrasi komik: logbook dengan checklist',
    'how.s3t': 'Logbook Mingguan',
    'how.s3': '15 menit lihat badai yang udah lewat, apa yang bikin kapal lambat, dan satu perbaikan kecil.',
    'how.s3illo': 'Ilustrasi komik: kapten lagi ngeliat cuaca',

    'price.eyebrow': 'Harga',
    'price.h2': 'Coba dulu, lanjut kalau udah cocok',
    'price.now': 'Tersedia sekarang',
    'price.soon': 'Segera hadir',
    'price.p1title': 'PirateCapt App',
    'price.p1price': 'Rp {price}/bulan',
    'price.p1desc': 'Peta Kapten, Quest Log, dan Logbook Mingguan.',
    'price.p1cta': 'Mulai Berlayar Gratis',
    'price.p1note': 'Gratis {days} hari, lalu Rp {price}/bulan. Batalin kapan aja.',
    'price.p2title': 'Ebook The Limit Breakers',
    'price.p2desc': '5 bab dengan ilustrasi komik dan worksheet refleksi.',
    'price.p3title': 'Kelas Kapten (workshop online)',
    'price.p3desc': 'Belajar bareng nyusun peta hidup dan sistem harian lo.',

    'wait.cta': 'Kabarin gue',
    'wait.label': 'Email atau WhatsApp',
    'wait.consent': 'Gue setuju data gue dipake buat ngabarin kalau udah rilis.',
    'wait.submit': 'Kirim',
    'wait.thanks': 'Siap, lo udah masuk daftar. Nanti kita kabarin pas udah rilis.',

    'testi.eyebrow': 'Kata para kapten',
    'testi.placeholder': 'Testimoni asli dari peserta tes awal',

    'faq.h2': 'Pertanyaan yang sering muncul',
    'faq.q1': 'Gratisnya berapa lama?',
    'faq.a1': 'Selama {days} hari masa coba lo bisa pakai semua fitur. Kalau gak cocok, batalin aja sebelum masa coba habis.',
    'faq.q2': 'Harus baca bukunya dulu?',
    'faq.a2': 'Nggak. PirateCapt dibuat buat yang belum baca juga.',
    'faq.q3': 'Butuh waktu berapa lama tiap hari?',
    'faq.a3': 'Sekitar 3 menit tiap pagi buat Quest Log, dan 15 menit seminggu sekali buat Logbook.',
    'faq.q4': 'Bisa bantu kecemasan gue?',
    'faq.a4': 'PirateCapt bantu hari lo lebih tertata. Kalau cemas atau capek udah ganggu aktivitas, ngobrol sama psikolog itu langkah bagus.',
    'faq.q5': 'Data gue aman?',
    'faq.a5': 'Kita cuma minta yang perlu dan gak dibagi ke pihak lain.',

    'final.h2': 'Minggu ini mau berlayar ke mana?',
    'final.sub': 'Naik kapal gratis selama {days} hari. Dapetin juga kartu Profil Kapten lo dan tips mingguan.',
    'form.name': 'Nama',
    'form.contact': 'Email atau WhatsApp',
    'form.contactHint': 'Contoh: kapten@email.com atau 0812xxxxxxx',
    'form.consent': 'Gue setuju data gue dipake buat ngirim hasil dan tips mingguan.',
    'form.submit': 'Join the Crew',
    'form.micro': 'Gratis {days} hari · Batalin kapan aja',
    'form.sending': 'Lagi dikirim…',
    'form.thanks': 'Selamat datang di kapal, {name}. Cek inbox atau WA lo, ya.',
    'err.name': 'Isi nama dulu ya',
    'err.contact': 'Email atau nomor WA-nya belum valid',
    'err.consent': 'Centang persetujuan dulu ya',
    'err.submit': 'Yah, gagal kirim. Coba lagi sebentar lagi, ya.',

    'footer.privacy': 'Kebijakan privasi',
  },

  en: {
    'meta.title': 'PirateCapt · Take the helm, focus on today first',
    'meta.desc': 'PirateCapt helps you get to know yourself, pick a 5-year destination, and focus on what matters each day. Try it free for {days} days.',
    'skip': 'Skip to content',

    'nav.how': 'How to sail',
    'nav.price': 'Pricing',
    'nav.faq': 'FAQ',
    'nav.cta': 'Be the Captain',
    'nav.menuOpen': 'Open menu',
    'nav.menuClose': 'Close menu',
    'nav.trial': 'Free for {days} days · Cancel anytime',

    'hero.eyebrow': 'For captains who are tired of rushing',
    'hero.h1': "Life doesn't have to be full speed all the time. Take the helm, and focus on today first.",
    'hero.sub': 'PirateCapt helps you get to know yourself, pick your destination island, then sail there slowly, one day at a time. Light, fun, and it won’t wear you out more.',
    'hero.cta': 'Become the Captain',
    'hero.cta2': 'See how to sail',
    'hero.micro': 'Free for {days} days · 5-minute setup · Cancel anytime',
    'hero.illo': 'Comic illustration: a relaxed captain on the deck of a small boat, sipping coffee, calm sea',

    'mock.label': 'Example of the PirateCapt app',
    'mock.title': 'Quest Log · Friday',
    'mock.q1': 'Send my CV to 2 companies',
    'mock.q2': '20-minute evening walk',
    'mock.q3': 'Read 10 pages',
    'mock.done': '7 quests done this week',
    'mock.checked': 'done',
    'mock.open': 'not done yet',

    'problem.eyebrow': 'Sound familiar?',
    'problem.h2': 'Sailing hard every day, but somehow never getting there',
    'problem.c1': 'Your to-do list piles up like cargo, and only the same few things ever get done.',
    'problem.c2': "You're already tired before you even lift the anchor.",
    'problem.c3': 'Someone asks where you want to dock in 5 years, and your mind goes blank.',
    'problem.close': "It's rarely about willpower. Usually you're chasing too many things at once, without a map of where you're headed.",

    'edu.eyebrow': 'Supplies for the voyage',
    'edu.h2': '3 simple ideas that change how we live our days',
    'edu.c1t': 'Time is limited',
    'edu.c1': "An average human life is roughly 4,000 weeks. It's not meant to scare you, it's a nudge to choose what truly matters.",
    'edu.c2t': 'Know your energy rhythm',
    'edu.c2': 'Some people are sharpest in the morning, others come alive at night. Do the important stuff during your best hours.',
    'edu.c3t': 'Just today, for now',
    'edu.c3': 'No captain reaches the island in a single day. What matters is that your ship keeps moving today.',
    'edu.caption': 'Taken from the book The Limit Breakers.',

    'how.eyebrow': 'How to sail',
    'how.h2': '3 steps, no fuss',
    'how.step': 'Step',
    'how.s1t': "Captain's Map",
    'how.s1': 'See your life in weeks, learn your energy type, and set your 5-year destination island using a template.',
    'how.s1illo': 'Comic illustration: a map to the destination island',
    'how.s2t': 'Quest Log',
    'how.s2': 'Every morning, pick the quest that matters most today. Everything else can wait on deck.',
    'how.s2illo': 'Comic illustration: a logbook with a checklist',
    'how.s3t': 'Weekly Logbook',
    'how.s3': "15 minutes to look back at the storms you've passed, what slowed your ship down, and one small fix.",
    'how.s3illo': 'Comic illustration: the captain checking the weather',

    'price.eyebrow': 'Pricing',
    'price.h2': 'Try it first, stay if it feels right',
    'price.now': 'Available now',
    'price.soon': 'Coming soon',
    'price.p1title': 'PirateCapt App',
    'price.p1price': 'Rp {price}/month',
    'price.p1desc': "Captain's Map, Quest Log, and Weekly Logbook.",
    'price.p1cta': 'Set Sail Free',
    'price.p1note': 'Free for {days} days, then Rp {price}/month. Cancel anytime.',
    'price.p2title': 'The Limit Breakers Ebook',
    'price.p2desc': '5 chapters with comic illustrations and reflection worksheets.',
    'price.p3title': "Captain's Class (online workshop)",
    'price.p3desc': 'Learn together how to build your life map and your daily system.',

    'wait.cta': 'Notify me',
    'wait.label': 'Email or WhatsApp',
    'wait.consent': 'I agree that my data can be used to tell me when it launches.',
    'wait.submit': 'Send',
    'wait.thanks': "You're on the list. We'll let you know when it's out.",

    'testi.eyebrow': 'What the captains say',
    'testi.placeholder': 'Real testimonial from an early tester',

    'faq.h2': 'Common questions',
    'faq.q1': 'How long is the free trial?',
    'faq.a1': "During your {days}-day trial you can use every feature. If it's not for you, just cancel before the trial ends.",
    'faq.q2': 'Do I need to read the book first?',
    'faq.a2': "Nope. PirateCapt is made for people who haven't read it too.",
    'faq.q3': 'How much time does it take each day?',
    'faq.a3': 'About 3 minutes each morning for the Quest Log, and 15 minutes once a week for the Logbook.',
    'faq.q4': 'Can it help with my anxiety?',
    'faq.a4': 'PirateCapt helps your days feel more organized. If anxiety or exhaustion is getting in the way of daily life, talking to a psychologist is a great step.',
    'faq.q5': 'Is my data safe?',
    'faq.a5': "We only ask for what we need, and we don't share it with anyone else.",

    'final.h2': 'Where do you want to sail this week?',
    'final.sub': 'Come aboard free for {days} days. You also get your Captain Profile card and weekly tips.',
    'form.name': 'Name',
    'form.contact': 'Email or WhatsApp',
    'form.contactHint': 'e.g. captain@email.com or 0812xxxxxxx',
    'form.consent': 'I agree that my data can be used to send my results and weekly tips.',
    'form.submit': 'Join the Crew',
    'form.micro': 'Free for {days} days · Cancel anytime',
    'form.sending': 'Sending…',
    'form.thanks': 'Welcome aboard, {name}. Check your inbox or WhatsApp.',
    'err.name': 'Please fill in your name',
    'err.contact': "That email or WhatsApp number doesn't look right yet",
    'err.consent': 'Please tick the consent box first',
    'err.submit': "Oops, that didn't send. Please try again in a moment.",

    'footer.privacy': 'Privacy policy',
  },
};

export const LANGS = ['id', 'en'];

export function t(lang, key, vars = {}) {
  const str = copy[lang]?.[key] ?? copy.id[key] ?? key;
  const all = { days: CONFIG.trialDays, price: CONFIG.price, ...vars };
  return str.replace(/\{(\w+)\}/g, (m, k) => (k in all ? all[k] : m));
}

/* ---------- Validasi (dipakai juga di tes) ---------- */
export function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}
// Nomor HP Indonesia: 08…, 628…, atau +628…, 10–15 digit total. Spasi dan tanda strip boleh.
export function isValidIdPhone(v) {
  const n = v.replace(/[\s().-]/g, '');
  return /^(?:\+62|62|0)8\d{7,11}$/.test(n);
}
export function isValidContact(v) {
  const s = v.trim();
  return isValidEmail(s) || isValidIdPhone(s);
}

/* ---------- Kirim data ---------- */
export async function submitLead({ name, contact, source }) {
  // TODO: connect to email/WA provider
  // Contoh: kirim ke Formspree, Google Sheets (Apps Script), Mailchimp, atau API WhatsApp.
  // Kembalikan Promise yang reject kalau gagal, supaya pesan error tampil ke user.
  console.info('[PirateCapt] lead', { name, contact, source });
  await new Promise((r) => setTimeout(r, 400));
  return { ok: true };
}

/* ---------- Browser ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode: abaikan */ } },
};

function init() {
  const root = document.documentElement;
  let lang = root.lang === 'en' ? 'en' : 'id';

  /* Bahasa */
  function applyLang(next) {
    lang = next;
    root.lang = next;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(lang, el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(lang, key));
      });
    });
    // Pesan error dan ucapan terima kasih yang sedang tampil
    document.querySelectorAll('[data-err-key]').forEach((el) => {
      el.textContent = el.dataset.errKey ? t(lang, el.dataset.errKey) : '';
    });
    document.querySelectorAll('[data-thanks-key]').forEach((el) => {
      el.textContent = t(lang, el.dataset.thanksKey, { name: el.dataset.name || '' });
    });
    document.title = t(lang, 'meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(lang, 'meta.desc'));
    const code = document.querySelector('[data-lang-code]');
    if (code) code.textContent = lang.toUpperCase();
    syncMenuLabel();
  }

  document.querySelector('[data-lang-toggle]')?.addEventListener('click', () => {
    const next = lang === 'id' ? 'en' : 'id';
    store.set('pc-lang', next);
    applyLang(next);
  });

  /* Tema */
  const themeBtn = document.querySelector('[data-theme-toggle]');
  themeBtn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('pc-theme', next);
    syncThemeMeta();
  });
  const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
  mq?.addEventListener?.('change', (e) => {
    if (!store.get('pc-theme')) { root.dataset.theme = e.matches ? 'dark' : 'light'; syncThemeMeta(); }
  });
  function syncThemeMeta() {
    themeBtn?.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', root.dataset.theme === 'dark' ? '#061627' : '#FDFBF6');
  }
  syncThemeMeta();

  /* Menu mobile */
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('nav-menu');
  function setMenu(open) {
    if (!menuBtn || !menu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.dataset.open = String(open);
    syncMenuLabel();
  }
  function syncMenuLabel() {
    if (!menuBtn) return;
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-label', t(lang, open ? 'nav.menuClose' : 'nav.menuOpen'));
  }
  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });

  /* Tombol "Kabarin gue" membuka form waitlist kecil */
  document.querySelectorAll('[data-waitlist-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      if (open) panel.querySelector('input')?.focus();
    });
  });

  /* Form */
  document.querySelectorAll('form[data-lead-form]').forEach((form) => {
    const source = form.dataset.source;
    const fields = {
      name: form.querySelector('[name="name"]'),
      contact: form.querySelector('[name="contact"]'),
      consent: form.querySelector('[name="consent"]'),
    };
    const status = form.querySelector('[data-form-status]');
    const submit = form.querySelector('button[type="submit"]');

    function setError(input, key) {
      if (!input) return;
      const err = document.getElementById(input.getAttribute('aria-errormessage'));
      input.setAttribute('aria-invalid', key ? 'true' : 'false');
      if (err) { err.dataset.errKey = key || ''; err.textContent = key ? t(lang, key) : ''; }
    }
    function validate() {
      const errors = [];
      if (fields.name) {
        const bad = fields.name.value.trim().length === 0;
        setError(fields.name, bad ? 'err.name' : null); if (bad) errors.push(fields.name);
      }
      if (fields.contact) {
        const bad = !isValidContact(fields.contact.value);
        setError(fields.contact, bad ? 'err.contact' : null); if (bad) errors.push(fields.contact);
      }
      if (fields.consent) {
        const bad = !fields.consent.checked;
        setError(fields.consent, bad ? 'err.consent' : null); if (bad) errors.push(fields.consent);
      }
      return errors;
    }
    // Hapus pesan error begitu isian diperbaiki
    Object.values(fields).forEach((input) => input?.addEventListener('change', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errors = validate();
      if (errors.length) { errors[0].focus(); return; }
      const name = fields.name ? fields.name.value.trim() : '';
      const contact = fields.contact.value.trim();
      submit.disabled = true;
      submit.dataset.label = submit.textContent;
      submit.textContent = t(lang, 'form.sending');
      if (status) { status.dataset.errKey = ''; status.textContent = ''; }
      try {
        await submitLead({ name, contact, source });
        const thanks = form.parentElement.querySelector('[data-thanks]');
        if (thanks) {
          thanks.dataset.name = name;
          thanks.textContent = t(lang, thanks.dataset.thanksKey, { name });
          thanks.hidden = false;
          form.hidden = true;
          thanks.focus();
        }
      } catch (err) {
        console.error(err);
        if (status) { status.dataset.errKey = 'err.submit'; status.textContent = t(lang, 'err.submit'); }
      } finally {
        submit.disabled = false;
        submit.textContent = submit.dataset.label;
      }
    });
  });

  initMotion();

  if (lang !== 'id') applyLang(lang);
  else syncMenuLabel();
}

/* ---------- Animasi: muncul saat di-scroll, progres pelayaran, hemat baterai ---------- */
function initMotion() {
  const reveals = document.querySelectorAll('[data-reveal]');
  const animated = document.querySelectorAll('[data-scene], .sea-divider');

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => revealIO.observe(el));

    // Animasi berhenti saat bagiannya tidak terlihat di layar
    const pauseIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting));
    });
    animated.forEach((el) => pauseIO.observe(el));
  }

  // Kapal kecil di bawah header bergerak sesuai seberapa jauh halaman di-scroll
  const header = document.querySelector('.site-header');
  if (header) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      header.style.setProperty('--p', p.toFixed(4));
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
