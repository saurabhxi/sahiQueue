export const SERVICES = [
  {
    id: "up-exam-form",
    title: "UP Exam & Recruitment Form",
    short: "Exam Form",
    category: "Exams",
    desk: "Desk A",
    etaMins: 8,
    popular: true,
    accent: "emerald",
    summary:
      "Check passport photo, signature sharpness, and JPG size before joining the counter.",
    checklist: [
      "Recent colour passport photo (plain light background)",
      "Clear black/blue ink signature on white paper",
      "Class 10 certificate & ID details handy",
    ],
    rules: {
      photoMinKb: 20,
      photoMaxKb: 50,
      targetMaxKb: 45,
      targetWidth: 350,
      targetHeight: 450,
      ratioLabel: "3.5 × 4.5 cm (approx)",
      formatNote:
        "Demo preset · Verify exact portal notice before final upload",
    },
  },
  {
    id: "income-caste-domicile",
    title: "Income, Caste & Domicile",
    short: "Certificates",
    category: "Certificates",
    desk: "Desk B",
    etaMins: 12,
    popular: true,
    accent: "sky",
    summary:
      "Pre-verify declaration scan and applicant photo for Jan Seva Kendra (e-District) filing.",
    checklist: [
      "Applicant photo (no shadow or harsh flash)",
      "Address & identity proof scan",
      "Signed self-declaration form",
    ],
    rules: {
      photoMinKb: 15,
      photoMaxKb: 60,
      targetMaxKb: 50,
      targetWidth: 350,
      targetHeight: 450,
      ratioLabel: "Portrait (light background)",
      formatNote: "Demo preset · Confirm local tehsil/CSC size limit",
    },
  },
  {
    id: "pan-application",
    title: "PAN Card Apply / Correction",
    short: "PAN Card",
    category: "ID & Tax",
    desk: "Desk C",
    etaMins: 10,
    popular: false,
    accent: "amber",
    summary:
      "Catch cropped faces, dark scans, and oversized images before operator submission.",
    checklist: [
      "Front-facing colour photo without glare",
      "Clean signature inside white box",
      "Supporting ID proof copy",
    ],
    rules: {
      photoMinKb: 10,
      photoMaxKb: 50,
      targetMaxKb: 40,
      targetWidth: 213,
      targetHeight: 213,
      ratioLabel: "Square crop (approx 1:1)",
      formatNote:
        "Demo preset · Final dimensions depend on selected PAN portal",
    },
  },
  {
    id: "aadhaar-update-prep",
    title: "Aadhaar Address Prep",
    short: "Address Prep",
    category: "ID & Tax",
    desk: "Desk B",
    etaMins: 9,
    popular: false,
    accent: "violet",
    summary:
      "Organize clear address proof scans and slot token before visiting an authorised centre.",
    checklist: [
      "Full four-corner scan of address proof",
      "Readable printed text with no finger overlap",
      "Mobile linked status confirmation",
    ],
    rules: {
      photoMinKb: 25,
      photoMaxKb: 200,
      targetMaxKb: 140,
      targetWidth: 800,
      targetHeight: 1050,
      ratioLabel: "Full document frame",
      formatNote:
        "Demo preset · SahiQueue only pre-checks image quality locally",
    },
  },
  {
    id: "scholarship-up",
    title: "Scholarship Renewal & Fresh",
    short: "Scholarship",
    category: "Schemes",
    desk: "Desk A",
    etaMins: 11,
    popular: true,
    accent: "emerald",
    summary:
      "Make sure student photo and receipt scans pass clarity checks on the first visit.",
    checklist: [
      "Student passport photo (clear face)",
      "Fee receipt & institute ID scan",
      "Income/caste certificate number ready",
    ],
    rules: {
      photoMinKb: 15,
      photoMaxKb: 40,
      targetMaxKb: 35,
      targetWidth: 320,
      targetHeight: 400,
      ratioLabel: "Portrait 4:5 (approx)",
      formatNote:
        "Demo preset · Verify current scholarship portal instructions",
    },
  },
  {
    id: "ration-card-family",
    title: "Ration Card Family Update",
    short: "Ration Card",
    category: "Schemes",
    desk: "Desk C",
    etaMins: 14,
    popular: false,
    accent: "sky",
    summary:
      "Bundle head-of-family photo and readable ID copies into one fast counter token.",
    checklist: [
      "Head-of-family clear colour photo",
      "Readable member ID scans",
      "Mobile number for SMS confirmation",
    ],
    rules: {
      photoMinKb: 15,
      photoMaxKb: 80,
      targetMaxKb: 60,
      targetWidth: 350,
      targetHeight: 450,
      ratioLabel: "Portrait (plain wall)",
      formatNote: "Demo preset · Standard quality guide for demo use",
    },
  },
];

export const CATEGORIES = [
  "All",
  "Exams",
  "Certificates",
  "ID & Tax",
  "Schemes",
];

export const SAMPLE_PREVIEWS = [
  {
    id: "prev-photo",
    title: "Passport Photo",
    category: "Exams",
    spec: "20–50 KB · JPG · Plain light wall",
    goodTitle: "Even light, centered face",
    goodPoints: [
      "Sharp focus on eyes",
      "Plain off-white background",
      "Shoulders straight, no glare",
    ],
    badTitle: "Flash shadow & tilt",
    badPoints: [
      "Dark shadow behind head",
      "Busy background or selfie tilt",
      "File too heavy (>100 KB)",
    ],
    kind: "photo",
  },
  {
    id: "prev-sign",
    title: "Signature Scan",
    category: "Exams",
    spec: "10–30 KB · Horizontal crop",
    goodTitle: "Crisp dark ink on white",
    goodPoints: [
      "Filled evenly inside box",
      "Flat lighting, no paper crease",
      "Tight horizontal crop",
    ],
    badTitle: "Faint ink & grey shadow",
    badPoints: [
      "Phone shadow covering half",
      "Too tiny inside full A4 page",
      "Blurred edges",
    ],
    kind: "signature",
  },
  {
    id: "prev-cert",
    title: "Certificate / ID Proof",
    category: "Certificates",
    spec: "50–200 KB · All 4 corners visible",
    goodTitle: "Flat frame, readable text",
    goodPoints: [
      "Full borders kept inside shot",
      "No flash hotspot on numbers",
      "Straight 90° alignment",
    ],
    badTitle: "Cut corners & glare",
    badPoints: [
      "Bottom seal cropped off",
      "Hand/finger over key lines",
      "Unreadable low-light blur",
    ],
    kind: "document",
  },
  {
    id: "prev-pan",
    title: "Square ID Crop",
    category: "ID & Tax",
    spec: "10–50 KB · Square ratio (1:1)",
    goodTitle: "Balanced headroom",
    goodPoints: [
      "Neutral expression, clear frame",
      "Soft indoor daylight",
      "Matches square template",
    ],
    badTitle: "Extreme close-up crop",
    badPoints: [
      "Forehead or chin clipped",
      "Stretched aspect ratio",
      "Heavy compression blocks",
    ],
    kind: "square",
  },
];

const QUEUE_KEY = "sahiqueue_v2_tokens";
const SAVED_KEY = "sahiqueue_v2_mine";

const SEED_TOKENS = [
  {
    code: "SQ-101",
    name: "Ankit Verma",
    serviceId: "up-exam-form",
    serviceTitle: "UP Exam & Recruitment Form",
    desk: "Desk A",
    slot: "10:30 AM",
    status: "serving",
    createdAt: Date.now() - 25 * 60000,
    fileCheck: {
      score: 94,
      sizeKb: 38,
      blurOk: true,
      lightOk: true,
      sizeOk: true,
      note: "Verified clean (demo)",
    },
    rejectReason: "",
    isDemoSeed: true,
  },
  {
    code: "SQ-102",
    name: "Priya Mishra",
    serviceId: "income-caste-domicile",
    serviceTitle: "Income, Caste & Domicile",
    desk: "Desk B",
    slot: "10:45 AM",
    status: "waiting",
    createdAt: Date.now() - 16 * 60000,
    fileCheck: {
      score: 89,
      sizeKb: 44,
      blurOk: true,
      lightOk: true,
      sizeOk: true,
      note: "Verified clean (demo)",
    },
    rejectReason: "",
    isDemoSeed: true,
  },
  {
    code: "SQ-103",
    name: "Rohan Tiwari",
    serviceId: "pan-application",
    serviceTitle: "PAN Card Apply / Correction",
    desk: "Desk C",
    slot: "11:00 AM",
    status: "flagged",
    createdAt: Date.now() - 9 * 60000,
    fileCheck: {
      score: 52,
      sizeKb: 142,
      blurOk: false,
      lightOk: true,
      sizeOk: false,
      note: "Blurry & oversized (demo)",
    },
    rejectReason:
      "Blurry face & file over 50 KB — re-upload before counter turn.",
    isDemoSeed: true,
  },
];

export function loadQueue() {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    if (!raw) {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(SEED_TOKENS));
      return SEED_TOKENS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_TOKENS;
  } catch {
    return SEED_TOKENS;
  }
}

export function saveQueue(tokens) {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(tokens));
  } catch {}
}

export function loadMyCodes() {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMyCode(code) {
  try {
    const prev = loadMyCodes().filter((c) => c !== code);
    localStorage.setItem(
      SAVED_KEY,
      JSON.stringify([code, ...prev].slice(0, 8)),
    );
  } catch {}
}

export function nextTokenCode(tokens) {
  const nums = tokens
    .map((t) => parseInt(String(t.code).replace(/\D/g, ""), 10))
    .filter((n) => Number.isFinite(n));
  const max = nums.length ? Math.max(...nums) : 100;
  return `SQ-${max + 1}`;
}

export function addQueueToken(entry) {
  const current = loadQueue();
  const code = nextTokenCode(current);
  const token = {
    ...entry,
    code,
    createdAt: Date.now(),
    rejectReason: entry.rejectReason || "",
  };
  const updated = [...current, token];
  saveQueue(updated);
  saveMyCode(code);
  return { token, tokens: updated };
}

export function updateQueueToken(code, patch) {
  const current = loadQueue();
  const updated = current.map((t) =>
    t.code === code ? { ...t, ...patch } : t,
  );
  saveQueue(updated);
  return updated;
}

export function resetDemoQueue() {
  saveQueue(SEED_TOKENS);
  return SEED_TOKENS;
}
