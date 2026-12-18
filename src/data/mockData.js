export const STORAGE_KEY = "sahiqueue_tokens_v1";

export const SERVICE_TYPES = [
  "UP Scholarship",
  "Domicile Certificate",
  "Caste & Income Renewal",
  "Exam / Admit Form",
];

export const INITIAL_QUEUE = [
  {
    id: "SQ-UP-101",
    name: "Ankit Yadav",
    service: "UP Scholarship",
    score: 96,
    slotTime: "10:05 AM",
    counter: "Counter 1",
    status: "Serving",
  },
  {
    id: "SQ-UP-102",
    name: "Sneha Gupta",
    service: "Domicile Certificate",
    score: 92,
    slotTime: "10:14 AM",
    counter: "Counter 1",
    status: "Waiting",
  },
  {
    id: "SQ-UP-103",
    name: "Vikram Singh",
    service: "Exam / Admit Form",
    score: 89,
    slotTime: "10:22 AM",
    counter: "Counter 2",
    status: "Waiting",
  },
];

export const DEMO_PRESETS = {
  blur: {
    id: "blur",
    label: "Blur Retry",
    shortDesc: "Glare & low-sharpness photo",
    applicantName: "Mohd. Arshad",
    service: "Caste & Income Renewal",
    scanScore: 38,
    status: "RETRY_BLUR",
    counter: "Hold",
    summary:
      "Photo blurry hai (score 38/100). Counter par jaane se pehle clear retake zaroori hai.",
    checks: [
      {
        field: "Scan Clarity",
        expected: ">= 65/100",
        found: "38/100 (Flash glare)",
        status: "warn",
      },
      {
        field: "Applicant Name",
        expected: "Mohd. Arshad",
        found: "Unreadable edge",
        status: "warn",
      },
      {
        field: "DOB Match",
        expected: "12/04/2004",
        found: "Pending clear scan",
        status: "warn",
      },
      {
        field: "Document Set",
        expected: "Aadhaar + Income Cert",
        found: "2 files uploaded",
        status: "pass",
      },
    ],
  },
  mismatch: {
    id: "mismatch",
    label: "Mismatch Alert",
    shortDesc: "DOB & name mismatch blocked",
    applicantName: "Priya Tiwari",
    service: "Exam / Admit Form",
    scanScore: 91,
    status: "BLOCKED",
    counter: "Blocked",
    summary:
      "Aadhaar aur 10th marksheet mein DOB mismatch hai. Token issue hone se pehle hi block kiya gaya.",
    checks: [
      {
        field: "Scan Clarity",
        expected: ">= 65/100",
        found: "91/100 (Clear)",
        status: "pass",
      },
      {
        field: "Applicant Name",
        expected: "Priya Tiwari",
        found: "P. Tiwari (Initial mismatch)",
        status: "fail",
      },
      {
        field: "DOB Match",
        expected: "14/05/2003 (Aadhaar)",
        found: "14/08/2003 (Marksheet)",
        status: "fail",
      },
      {
        field: "Father Name",
        expected: "Rajesh Tiwari",
        found: "Rajesh Tiwari",
        status: "pass",
      },
    ],
  },
  pass: {
    id: "pass",
    label: "Green Pass",
    shortDesc: "All fields verified → QR Token",
    applicantName: "Ramesh Kumar Verma",
    service: "UP Scholarship",
    scanScore: 95,
    status: "VERIFIED",
    counter: "Counter 1",
    summary:
      "Saare required documents clear aur consistent hain. Smart slot QR token generate ho gaya hai.",
    checks: [
      {
        field: "Scan Clarity",
        expected: ">= 65/100",
        found: "95/100 (Sharp)",
        status: "pass",
      },
      {
        field: "Applicant Name",
        expected: "Ramesh Kumar Verma",
        found: "Ramesh Kumar Verma",
        status: "pass",
      },
      {
        field: "DOB Match",
        expected: "09/11/2005",
        found: "09/11/2005",
        status: "pass",
      },
      {
        field: "Income Cert Validity",
        expected: "Valid (<= 3 yrs)",
        found: "Issued 2025 (Valid)",
        status: "pass",
      },
    ],
  },
};

export const ALGORITHM_SNIPPET = `function evaluatePreCheck(docs, formSchema) {
  // 1. Edge clarity gate (on-device, no upload needed)
  const clarity = measureEdgeSharpness(docs.previewCanvas);
  if (clarity.score < 65) {
    return { status: 'RETRY_BLUR', token: null, reason: 'Clear photo dubara click karein' };
  }

  // 2. Deterministic cross-document field check
  const mismatches = crossCompareFields(docs.extracted, formSchema.required);
  if (mismatches.length > 0) {
    return { status: 'BLOCKED', token: null, mismatches };
  }

  // 3. Issue hash-only QR token & smart slot
  const tokenId = nextSlotToken('SQ-UP');
  return { status: 'VERIFIED', tokenId, etaSlot: computeNextSlot(queue) };
}`;

export const COMPARISON_ROWS = [
  {
    feature: "Blur / glare check before queue",
    sahiqueue: "Yes (On-device gate)",
    normalToken: "No",
    whatsappCafe: "Manual late reply",
    digilockerOnly: "No camera quality check",
  },
  {
    feature: "Cross-doc DOB / name mismatch catch",
    sahiqueue: "Yes (Pre-token)",
    normalToken: "Counter par pata chalta hai",
    whatsappCafe: "Manual typing risk",
    digilockerOnly: "Manual verification",
  },
  {
    feature: "Smart ETA slot virtual token",
    sahiqueue: "Yes (QR + Counter sync)",
    normalToken: "Static slip only",
    whatsappCafe: "No queue system",
    digilockerOnly: "No queue layer",
  },
  {
    feature: "Low-connectivity venue readiness",
    sahiqueue: "Offline mock / lightweight UI",
    normalToken: "Paper based",
    whatsappCafe: "Slow media downloads",
    digilockerOnly: "Internet dependent",
  },
];

export const PRICING_PLANS = [
  {
    name: "Cyber Cafe Starter",
    price: "~₹499",
    unit: "/month (pilot)",
    highlight: false,
    desc: "Single desk cyber cafes aur campus form shops ke liye.",
    features: [
      "1 Operator counter screen",
      "Up to ~600 pre-checks / month",
      "Blur gate + mismatch checklist",
      "QR token slip printing & share",
    ],
  },
  {
    name: "Jan Seva Kendra Pro",
    price: "~₹1,499",
    unit: "/month (pilot)",
    highlight: true,
    desc: "High-footfall CSCs aur district-level seva kendras ke liye.",
    features: [
      "Up to 4 counters with live sync",
      "Unlimited pre-check templates",
      "UP Scholarship, Caste & Domicile rules",
      "Daily rejection-saved report export",
    ],
  },
  {
    name: "College / Block Pack",
    price: "Custom",
    unit: "per campus / drive",
    highlight: false,
    desc: "University admission drives aur exam form desks ke liye.",
    features: [
      "Multi-hall smart slot balancing",
      "Hindi / English kiosk mode",
      "Zero raw-ID retention audit mode",
      "Dedicated onboarding support",
    ],
  },
];

export const PRIVACY_PILLARS = [
  {
    title: "Zero Permanent ID Storage",
    desc: "Pre-check demo poori tarah browser memory mein chalta hai; raw Aadhaar images server par save nahi hoti.",
  },
  {
    title: "Edge Sharpness Gate",
    desc: "Blur aur flash glare client-side canvas math se check hota hai, jisse bandwidth aur privacy dono bachte hain.",
  },
  {
    title: "Hash-Only QR Token",
    desc: "Queue ticket ke QR code mein sirf Token ID aur slot metadata rehta hai, sensitive document number nahi.",
  },
  {
    title: "Auto-Expiry After Slot",
    desc: "Verification complete hote hi temporary session data clear karne ka privacy-first design rakha gaya hai.",
  },
];
