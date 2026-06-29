import React, { useState, useEffect, useRef } from "react";
import {
  Eye, EyeOff, Check, X, Sparkles, Settings, Globe, Palette, MousePointer2,
  Crown, LogOut, Plus, MapPin, Zap, ShieldCheck, Wallet, CreditCard,
  ChevronRight, AlertTriangle, Trash2, Droplets, Construction, Lightbulb,
  PawPrint, Bot, Mail, Lock, User, Phone, ArrowLeft, Mic, Volume2, Pencil, PhoneCall
} from "lucide-react";

/* ============================== DATA ============================== */

const INDIAN_STATES = [
  "Andhra Pradesh","Bihar","Delhi","Gujarat","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Punjab","Rajasthan","Tamil Nadu",
  "Telangana","Uttar Pradesh","West Bengal"
];

const CATEGORIES = [
  { key: "waste", icon: Trash2 },
  { key: "infrastructure", icon: Construction },
  { key: "water", icon: Droplets },
  { key: "electricity", icon: Lightbulb },
  { key: "safety", icon: AlertTriangle },
  { key: "animals", icon: PawPrint },
];

const THEMES = {
  midnight: {
    key: "midnight",
    bg: "bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900",
    panel: "bg-slate-900/40 border-cyan-400/20",
    accent: "text-cyan-400", accent2: "text-purple-400",
    btn: "bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400",
    ring: "focus:ring-cyan-400/60 focus:border-cyan-400",
    chip: "bg-cyan-500/10 text-cyan-300 border-cyan-400/30",
    glow: "shadow-[0_0_40px_rgba(34,211,238,0.25)]",
    blob1: "bg-cyan-500/30", blob2: "bg-purple-500/30",
  },
  emerald: {
    key: "emerald",
    bg: "bg-gradient-to-br from-emerald-950 via-black to-green-950",
    panel: "bg-emerald-950/40 border-emerald-400/20",
    accent: "text-emerald-400", accent2: "text-lime-400",
    btn: "bg-gradient-to-r from-emerald-500 to-lime-500 hover:from-emerald-400 hover:to-lime-400",
    ring: "focus:ring-emerald-400/60 focus:border-emerald-400",
    chip: "bg-emerald-500/10 text-emerald-300 border-emerald-400/30",
    glow: "shadow-[0_0_40px_rgba(52,211,153,0.25)]",
    blob1: "bg-emerald-500/30", blob2: "bg-lime-500/30",
  },
  sunset: {
    key: "sunset",
    bg: "bg-gradient-to-br from-orange-950 via-rose-950 to-pink-950",
    panel: "bg-rose-950/40 border-orange-400/20",
    accent: "text-orange-400", accent2: "text-pink-400",
    btn: "bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-400 hover:to-pink-400",
    ring: "focus:ring-orange-400/60 focus:border-orange-400",
    chip: "bg-orange-500/10 text-orange-300 border-orange-400/30",
    glow: "shadow-[0_0_40px_rgba(251,146,60,0.25)]",
    blob1: "bg-orange-500/30", blob2: "bg-pink-500/30",
  },
  cyberpunk: {
    key: "cyberpunk",
    bg: "bg-gradient-to-br from-black via-zinc-900 to-black",
    panel: "bg-black/50 border-yellow-400/30",
    accent: "text-yellow-400", accent2: "text-sky-400",
    btn: "bg-gradient-to-r from-yellow-400 to-sky-500 hover:from-yellow-300 hover:to-sky-400 !text-black",
    ring: "focus:ring-yellow-400/60 focus:border-yellow-400",
    chip: "bg-yellow-400/10 text-yellow-300 border-yellow-400/30",
    glow: "shadow-[0_0_40px_rgba(250,204,21,0.25)]",
    blob1: "bg-yellow-400/20", blob2: "bg-sky-500/30",
  },
  royalgold: {
    key: "royalgold",
    bg: "bg-gradient-to-br from-black via-zinc-950 to-amber-950",
    panel: "bg-zinc-950/50 border-amber-400/25",
    accent: "text-amber-400", accent2: "text-yellow-200",
    btn: "bg-gradient-to-r from-amber-400 to-yellow-600 hover:from-amber-300 hover:to-yellow-500 !text-black",
    ring: "focus:ring-amber-400/60 focus:border-amber-400",
    chip: "bg-amber-400/10 text-amber-300 border-amber-400/30",
    glow: "shadow-[0_0_40px_rgba(251,191,36,0.25)]",
    blob1: "bg-amber-400/20", blob2: "bg-yellow-600/20",
  },
  aurora: {
    key: "aurora",
    bg: "bg-gradient-to-br from-fuchsia-950 via-indigo-950 to-sky-950",
    panel: "bg-indigo-950/40 border-fuchsia-400/20",
    accent: "text-fuchsia-400", accent2: "text-sky-300",
    btn: "bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 hover:from-fuchsia-400 hover:via-violet-400 hover:to-sky-400",
    ring: "focus:ring-fuchsia-400/60 focus:border-fuchsia-400",
    chip: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-400/30",
    glow: "shadow-[0_0_40px_rgba(232,121,249,0.25)]",
    blob1: "bg-fuchsia-500/30", blob2: "bg-sky-500/30",
  },
};

const PARTICLE_POS = [
  [8,15,3],[22,72,2],[35,30,4],[48,85,2],[60,10,3],[72,55,2],
  [85,28,4],[15,90,2],[92,68,3],[40,55,2],[65,80,3],[5,45,2],
];

const SEVERITY = ["low", "medium", "high"];

const SEV_LABEL = {
  en: { low: "Low", medium: "Medium", high: "High" },
  hi: { low: "कम", medium: "मध्यम", high: "उच्च" },
  ta: { low: "குறைவு", medium: "நடுத்தர", high: "அதிக" },
};

const TIME_WINDOW = {
  en: { low: "this week", medium: "within 2-3 days", high: "within 24 hours" },
  hi: { low: "इस सप्ताह", medium: "2-3 दिनों में", high: "24 घंटों के भीतर" },
  ta: { low: "இந்த வாரத்தில்", medium: "2-3 நாட்களில்", high: "24 மணி நேரத்திற்குள்" },
};

const SOLUTIONS = {
  en: {
    waste: (s, p, w) => `This is a ${s}-priority waste issue affecting about ${p} people. Recommend dispatching a collection crew ${w} and placing a segregated bin nearby.`,
    infrastructure: (s, p, w) => `Marked ${s} priority, affecting roughly ${p} commuters. Suggest an interim cold-mix patch now, with a permanent repair logged for civic works ${w}.`,
    water: (s, p, w) => `A ${s}-priority water supply issue impacting about ${p} households. Recommend a pressure/valve inspection by the water board ${w}.`,
    electricity: (s, p, w) => `${s}-priority electrical fault affecting about ${p} residents. Recommend the local discom dispatch a lineman ${w} for inspection and repair.`,
    safety: (s, p, w) => `${s}-priority public safety concern affecting about ${p} people nearby. Recommend alerting local police patrol and adding signage/lighting ${w}.`,
    animals: (s, p, w) => `${s}-priority stray animal concern affecting about ${p} residents. Recommend contacting municipal animal control / an NGO for a sterilization-vaccination drive ${w}.`,
  },
  hi: {
    waste: (s, p, w) => `यह ${s} प्राथमिकता वाली कचरा समस्या है जो लगभग ${p} लोगों को प्रभावित करती है। ${w} सफाई दल भेजने और पास में अलग कचरा पात्र रखने की सलाह है।`,
    infrastructure: (s, p, w) => `${s} प्राथमिकता के रूप में चिह्नित, लगभग ${p} यात्री प्रभावित। अभी अस्थायी मरम्मत और ${w} स्थायी मरम्मत के लिए नगर निगम को सूचित करने की सलाह।`,
    water: (s, p, w) => `लगभग ${p} घरों को प्रभावित करने वाली ${s} प्राथमिकता की पानी की समस्या। ${w} जल बोर्ड द्वारा दबाव/वॉल्व जांच की सलाह।`,
    electricity: (s, p, w) => `लगभग ${p} निवासियों को प्रभावित करने वाली ${s} प्राथमिकता की बिजली खराबी। ${w} स्थानीय बिजली विभाग से लाइनमैन भेजने की सलाह।`,
    safety: (s, p, w) => `आस-पास लगभग ${p} लोगों को प्रभावित करने वाली ${s} प्राथमिकता की सार्वजनिक सुरक्षा चिंता। पुलिस गश्त को सूचित करने और ${w} संकेत/प्रकाश व्यवस्था जोड़ने की सलाह।`,
    animals: (s, p, w) => `लगभग ${p} निवासियों को प्रभावित करने वाली ${s} प्राथमिकता की आवारा पशु समस्या। ${w} नगर निगम पशु नियंत्रण/एनजीओ से नसबंदी-टीकाकरण अभियान हेतु संपर्क करने की सलाह।`,
  },
  ta: {
    waste: (s, p, w) => `இது ${s} முன்னுரிமை கொண்ட கழிவு சிக்கல், இது சுமார் ${p} பேரை பாதிக்கிறது. ${w} சுத்தம் செய்யும் குழுவை அனுப்பவும், அருகில் தனி குப்பைத் தொட்டியை வைக்கவும் பரிந்துரை.`,
    infrastructure: (s, p, w) => `${s} முன்னுரிமையாக குறிக்கப்பட்டுள்ளது, சுமார் ${p} பயணிகள் பாதிக்கப்படுகின்றனர். இப்போது தற்காலிக பழுதுபார்ப்பு, ${w} நிரந்தர பழுதுபார்ப்புக்காக நகராட்சிக்கு தெரிவிக்க பரிந்துரை.`,
    water: (s, p, w) => `சுமார் ${p} வீடுகளை பாதிக்கும் ${s} முன்னுரிமை குடிநீர் சிக்கல். ${w} நீர் வாரியத்தால் அழுத்த/வால்வு ஆய்வு பரிந்துரை.`,
    electricity: (s, p, w) => `சுமார் ${p} குடியிருப்பாளர்களை பாதிக்கும் ${s} முன்னுரிமை மின் கோளாறு. ${w} உள்ளூர் மின் வாரியத்திடம் இருந்து லைன்மேனை அனுப்ப பரிந்துரை.`,
    safety: (s, p, w) => `அருகில் சுமார் ${p} பேரை பாதிக்கும் ${s} முன்னுரிமை பொது பாதுகாப்பு கவலை. காவல் ரோந்துக்கு தெரிவிக்கவும், ${w} அறிகுறிகள்/விளக்குகளை சேர்க்கவும் பரிந்துரை.`,
    animals: (s, p, w) => `சுமார் ${p} குடியிருப்பாளர்களை பாதிக்கும் ${s} முன்னுரிமை தெருநாய்/விலங்கு சிக்கல். ${w} நகராட்சி விலங்கு கட்டுப்பாடு/தொண்டு நிறுவனத்தை தொடர்புகொண்டு கருத்தடை-தடுப்பூசி இயக்கத்திற்கு பரிந்துரை.`,
  },
};

function buildSolution(category, sevKey, people, lang) {
  const sevLabel = SEV_LABEL[lang][sevKey] || SEV_LABEL[lang].medium;
  const window_ = TIME_WINDOW[lang][sevKey] || TIME_WINDOW[lang].medium;
  const fn = (SOLUTIONS[lang] && SOLUTIONS[lang][category]) || SOLUTIONS.en[category];
  return fn(sevLabel, people, window_);
}

const THEME_KEYS = Object.keys(THEMES);

const T = {
  en: {
    tagline: "Hyper-local problems. Solved together.",
    nav_dashboard: "Dashboard", nav_settings: "Settings", nav_logout: "Log out",
    free_member: "Free Member", premium_label: "Premium",
    login_title: "Welcome back", login_subtitle: "Sign in to keep your neighborhood moving",
    email: "Email address", password: "Password", confirm_password: "Confirm password",
    full_name: "Full name", phone: "Mobile number", login_button: "Sign in",
    no_account: "New to AuraLocal?", register_link: "Create an account",
    forgot_password: "Forgot password?", have_account: "Already have an account?", login_link: "Sign in",
    register_title: "Join AuraLocal", register_subtitle: "Free forever, upgrade anytime",
    register_button: "Create free account",
    forgot_title: "Reset your password", forgot_subtitle: "We'll send a code to your email",
    send_otp: "Send OTP", otp_sent: "Code sent! Check your inbox (demo code: 123456)",
    enter_otp: "Enter OTP", new_password: "New password", reset_password: "Reset password",
    back_to_login: "Back to sign in",
    req_len: "At least 8 characters", req_upper: "One uppercase letter",
    req_num: "One number", req_special: "One special character",
    state: "State", city: "City / Town",
    welcome_back: "Welcome back", days_active: "Days active",
    time_travel: "Time Travel: Skip 1 Week",
    report_issue: "Report an issue", issue_title: "Issue title", issue_category: "Category",
    issue_location: "Location", issue_description: "Describe the issue (or use the mic)", submit_issue: "Submit report",
    recent_issues: "Community reports", ai_solution: "AI-suggested solution",
    severity: "Severity", people_affected: "People affected (approx.)",
    cat_waste: "Waste Management", cat_infrastructure: "Roads & Infrastructure",
    cat_water: "Water Supply", cat_electricity: "Electricity", cat_safety: "Public Safety",
    cat_animals: "Stray Animals",
    settings_title: "Settings", theme: "Theme", language: "Language", cursor: "Cursor style",
    theme_midnight: "Midnight Neon", theme_emerald: "Emerald City",
    theme_sunset: "Sunset Vibe", theme_cyberpunk: "Cyberpunk",
    theme_royalgold: "Royal Gold", theme_aurora: "Aurora Holographic",
    cursor_default: "Default", cursor_glow: "Glowing Dot", cursor_ring: "Expanding Ring",
    close: "Close",
    premium_title: "AuraLocal Premium Chat",
    premium_subtitle: "You've been an active citizen for a week. Go further.",
    premium_f1: "Advanced AI local analysis", premium_f2: "Priority community voting",
    premium_f3: "Direct connect with local authorities",
    monthly: "Monthly", yearly: "Yearly", per_month: "/month", per_year: "/year",
    save_pct: "Save 16%", pay_upi: "Pay with UPI", pay_card: "Pay with Card",
    not_interested: "Not interested, continue free",
    member_since: "Member since",
    my_account: "My Account", status: "Status", edit: "Edit", save: "Save", cancel: "Cancel",
    listen: "Listen", speak_hint: "Tap to speak", listening: "Listening…", speaking: "Speaking…",
    voice_unsupported: "Voice input isn't supported in this browser.",
    helplines_title: "Helplines", hl_national: "National (toll-free)", hl_city_sample: "Civic helpline (sample)",
    hl_emergency: "All emergencies (police/fire/ambulance)", hl_cyber: "Cyber crime / online fraud",
    hl_consumer: "Consumer complaints", hl_child: "Child helpline", hl_senior: "Senior citizens",
    hl_women: "Women's helpline", call: "Call",
    hl_disclaimer: "Verified govt. helplines as of mid-2026. City-specific civic numbers vary — confirm locally before relying on them.",
  },
  hi: {
    tagline: "स्थानीय समस्याएं। साथ मिलकर हल।",
    nav_dashboard: "डैशबोर्ड", nav_settings: "सेटिंग्स", nav_logout: "लॉग आउट",
    free_member: "फ्री मेंबर", premium_label: "प्रीमियम",
    login_title: "वापसी पर स्वागत है", login_subtitle: "अपने मोहल्ले को आगे बढ़ाने के लिए साइन इन करें",
    email: "ईमेल पता", password: "पासवर्ड", confirm_password: "पासवर्ड की पुष्टि करें",
    full_name: "पूरा नाम", phone: "मोबाइल नंबर", login_button: "साइन इन करें",
    no_account: "AuraLocal पर नए हैं?", register_link: "खाता बनाएं",
    forgot_password: "पासवर्ड भूल गए?", have_account: "क्या पहले से खाता है?", login_link: "साइन इन करें",
    register_title: "AuraLocal से जुड़ें", register_subtitle: "हमेशा फ्री, कभी भी अपग्रेड करें",
    register_button: "फ्री खाता बनाएं",
    forgot_title: "पासवर्ड रीसेट करें", forgot_subtitle: "हम आपके ईमेल पर कोड भेजेंगे",
    send_otp: "OTP भेजें", otp_sent: "कोड भेज दिया गया! इनबॉक्स देखें (डेमो कोड: 123456)",
    enter_otp: "OTP दर्ज करें", new_password: "नया पासवर्ड", reset_password: "पासवर्ड रीसेट करें",
    back_to_login: "साइन इन पर वापस जाएं",
    req_len: "कम से कम 8 अक्षर", req_upper: "एक बड़ा अक्षर (अपरकेस)",
    req_num: "एक अंक", req_special: "एक विशेष चिह्न",
    state: "राज्य", city: "शहर / कस्बा",
    welcome_back: "वापसी पर स्वागत है", days_active: "सक्रिय दिन",
    time_travel: "टाइम ट्रैवल: 1 सप्ताह आगे बढ़ें",
    report_issue: "समस्या दर्ज करें", issue_title: "समस्या का शीर्षक", issue_category: "श्रेणी",
    issue_location: "स्थान", issue_description: "समस्या बताएं (या माइक का उपयोग करें)", submit_issue: "रिपोर्ट जमा करें",
    recent_issues: "सामुदायिक रिपोर्ट", ai_solution: "AI द्वारा सुझाया गया समाधान",
    severity: "गंभीरता", people_affected: "प्रभावित लोग (लगभग)",
    cat_waste: "कचरा प्रबंधन", cat_infrastructure: "सड़कें और बुनियादी ढांचा",
    cat_water: "पानी की सप्लाई", cat_electricity: "बिजली", cat_safety: "सार्वजनिक सुरक्षा",
    cat_animals: "आवारा पशु",
    settings_title: "सेटिंग्स", theme: "थीम", language: "भाषा", cursor: "कर्सर स्टाइल",
    theme_midnight: "मिडनाइट नियॉन", theme_emerald: "एमराल्ड सिटी",
    theme_sunset: "सनसेट वाइब", theme_cyberpunk: "साइबरपंक",
    theme_royalgold: "रॉयल गोल्ड", theme_aurora: "ऑरोरा होलोग्राफिक",
    cursor_default: "डिफ़ॉल्ट", cursor_glow: "चमकता डॉट", cursor_ring: "बढ़ता हुआ रिंग",
    close: "बंद करें",
    premium_title: "AuraLocal प्रीमियम चैट",
    premium_subtitle: "आप एक सप्ताह से सक्रिय नागरिक रहे हैं। आगे बढ़ें।",
    premium_f1: "उन्नत AI स्थानीय विश्लेषण", premium_f2: "प्राथमिकता सामुदायिक वोटिंग",
    premium_f3: "स्थानीय अधिकारियों से सीधा संपर्क",
    monthly: "मासिक", yearly: "वार्षिक", per_month: "/माह", per_year: "/वर्ष",
    save_pct: "16% की बचत करें", pay_upi: "UPI से भुगतान करें", pay_card: "कार्ड से भुगतान करें",
    not_interested: "दिलचस्पी नहीं, फ्री जारी रखें",
    member_since: "सदस्य बने",
    my_account: "मेरा खाता", status: "स्थिति", edit: "संपादित करें", save: "सेव करें", cancel: "रद्द करें",
    listen: "सुनें", speak_hint: "बोलने के लिए टैप करें", listening: "सुन रहा है…", speaking: "बोल रहा है…",
    voice_unsupported: "इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है।",
    helplines_title: "हेल्पलाइन", hl_national: "राष्ट्रीय (टोल-फ्री)", hl_city_sample: "नागरिक हेल्पलाइन (उदाहरण)",
    hl_emergency: "सभी आपात स्थितियाँ (पुलिस/अग्निशमन/एम्बुलेंस)", hl_cyber: "साइबर अपराध / ऑनलाइन धोखाधड़ी",
    hl_consumer: "उपभोक्ता शिकायतें", hl_child: "चाइल्ड हेल्पलाइन", hl_senior: "वरिष्ठ नागरिक",
    hl_women: "महिला हेल्पलाइन", call: "कॉल करें",
    hl_disclaimer: "मध्य-2026 तक सरकारी हेल्पलाइनों की पुष्टि की गई है। शहर-विशिष्ट नागरिक नंबर अलग-अलग होते हैं — स्थानीय रूप से पुष्टि करें।",
  },
  ta: {
    tagline: "உள்ளூர் சிக்கல்கள். ஒன்றாக தீர்வு.",
    nav_dashboard: "டாஷ்போர்டு", nav_settings: "அமைப்புகள்", nav_logout: "வெளியேறு",
    free_member: "ஃப்ரீ உறுப்பினர்", premium_label: "பிரீமியம்",
    login_title: "மீண்டும் வரவேற்கிறோம்", login_subtitle: "உங்கள் பகுதியை முன்னேற்ற உள்நுழையவும்",
    email: "மின்னஞ்சல் முகவரி", password: "கடவுச்சொல்", confirm_password: "கடவுச்சொல்லை உறுதிசெய்க",
    full_name: "முழு பெயர்", phone: "மொபைல் எண்", login_button: "உள்நுழை",
    no_account: "AuraLocal-க்கு புதியவரா?", register_link: "கணக்கை உருவாக்கு",
    forgot_password: "கடவுச்சொல் மறந்துவிட்டதா?", have_account: "ஏற்கனவே கணக்கு உள்ளதா?", login_link: "உள்நுழை",
    register_title: "AuraLocal-இல் இணையுங்கள்", register_subtitle: "எப்போதும் ஃப்ரீ, எப்போது வேண்டுமானாலும் அப்கிரேடு செய்யலாம்",
    register_button: "ஃப்ரீ கணக்கை உருவாக்கு",
    forgot_title: "கடவுச்சொல்லை மீட்டமை", forgot_subtitle: "உங்கள் மின்னஞ்சலுக்கு குறியீடு அனுப்புவோம்",
    send_otp: "OTP அனுப்பு", otp_sent: "குறியீடு அனுப்பப்பட்டது! இன்பாக்ஸைப் பார்க்கவும் (டெமோ குறியீடு: 123456)",
    enter_otp: "OTP-ஐ உள்ளிடவும்", new_password: "புதிய கடவுச்சொல்", reset_password: "கடவுச்சொல்லை மீட்டமை",
    back_to_login: "உள்நுழைவுக்குத் திரும்பு",
    req_len: "குறைந்தது 8 எழுத்துகள்", req_upper: "ஒரு பெரிய எழுத்து",
    req_num: "ஒரு எண்", req_special: "ஒரு சிறப்பு குறி",
    state: "மாநிலம்", city: "நகரம் / ஊர்",
    welcome_back: "மீண்டும் வரவேற்கிறோம்", days_active: "செயலில் இருந்த நாட்கள்",
    time_travel: "டைம் ட்ராவல்: 1 வாரம் தாண்டு",
    report_issue: "சிக்கலைப் புகாரளி", issue_title: "சிக்கலின் தலைப்பு", issue_category: "வகை",
    issue_location: "இடம்", issue_description: "சிக்கலை விவரிக்கவும் (அல்லது மைக் பயன்படுத்தவும்)", submit_issue: "புகாரை சமர்ப்பி",
    recent_issues: "சமூக புகார்கள்", ai_solution: "AI பரிந்துரைத்த தீர்வு",
    severity: "தீவிரம்", people_affected: "பாதிக்கப்பட்டோர் (தோராயமாக)",
    cat_waste: "கழிவு மேலாண்மை", cat_infrastructure: "சாலைகள் & உள்கட்டமைப்பு",
    cat_water: "குடிநீர் வழங்கல்", cat_electricity: "மின்சாரம்", cat_safety: "பொது பாதுகாப்பு",
    cat_animals: "தெருநாய்/விலங்குகள்",
    settings_title: "அமைப்புகள்", theme: "தீம்", language: "மொழி", cursor: "கர்சர் பாங்கு",
    theme_midnight: "மிட்நைட் நியான்", theme_emerald: "எமரால்டு சிட்டி",
    theme_sunset: "சன்செட் வைப்", theme_cyberpunk: "சைபர்பங்க்",
    theme_royalgold: "ராயல் கோல்டு", theme_aurora: "அரோரா ஹோலோகிராஃபிக்",
    cursor_default: "இயல்பு", cursor_glow: "ஒளிரும் புள்ளி", cursor_ring: "விரிவாகும் வளையம்",
    close: "மூடு",
    premium_title: "AuraLocal பிரீமியம் சாட்",
    premium_subtitle: "ஒரு வாரமாக நீங்கள் சுறுசுறுப்பான குடிமகன். இன்னும் முன்னேறுங்கள்.",
    premium_f1: "மேம்பட்ட AI உள்ளூர் பகுப்பாய்வு", premium_f2: "முன்னுரிமை சமூக வோட்டிங்",
    premium_f3: "உள்ளூர் அதிகாரிகளுடன் நேரடி தொடர்பு",
    monthly: "மாதம்", yearly: "வருடம்", per_month: "/மாதம்", per_year: "/வருடம்",
    save_pct: "16% சேமிக்கவும்", pay_upi: "UPI மூலம் செலுத்து", pay_card: "கார்டு மூலம் செலுத்து",
    not_interested: "ஆர்வமில்லை, ஃப்ரீயில் தொடரவும்",
    member_since: "உறுப்பினர் ஆனது",
    my_account: "என் கணக்கு", status: "நிலை", edit: "திருத்து", save: "சேமி", cancel: "ரத்து செய்",
    listen: "கேள்", speak_hint: "பேச தட்டவும்", listening: "கேட்கிறது…", speaking: "பேசுகிறது…",
    voice_unsupported: "இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை.",
    helplines_title: "உதவி எண்கள்", hl_national: "தேசிய (கட்டணமில்லா)", hl_city_sample: "நகர்ப்புற உதவி எண் (மாதிரி)",
    hl_emergency: "அனைத்து அவசரநிலைகள் (போலீஸ்/தீயணைப்பு/ஆம்புலன்ஸ்)", hl_cyber: "சைபர் குற்றம் / ஆன்லைன் மோசடி",
    hl_consumer: "நுகர்வோர் புகார்கள்", hl_child: "குழந்தைகள் உதவி எண்", hl_senior: "மூத்த குடிமக்கள்",
    hl_women: "பெண்கள் உதவி எண்", call: "அழைக்கவும்",
    hl_disclaimer: "2026 நடுப்பகுதி வரை சரிபார்க்கப்பட்ட அரசு உதவி எண்கள். நகர-சார்ந்த எண்கள் வேறுபடும் — உள்ளூராக உறுதிசெய்யவும்.",
  },
};

const SEED_ISSUES = [
  { id: 1, title: "Overflowing garbage bin near Sector 12 market", category: "waste", location: "Sector 12, Gurugram, Haryana", votes: 34, severity: "medium", people: 60 },
  { id: 2, title: "Pothole cluster on MG Road causing two-wheeler accidents", category: "infrastructure", location: "MG Road, Bengaluru, Karnataka", votes: 58, severity: "high", people: 120 },
  { id: 3, title: "Low water pressure in Anna Nagar for 3rd straight day", category: "water", location: "Anna Nagar, Chennai, Tamil Nadu", votes: 21, severity: "medium", people: 40 },
  { id: 4, title: "Frequent evening power cuts in Koramangala 5th Block", category: "electricity", location: "Koramangala, Bengaluru, Karnataka", votes: 46, severity: "high", people: 200 },
  { id: 5, title: "Broken streetlights near school zone, unsafe after dark", category: "safety", location: "Salt Lake Sector 5, Kolkata, West Bengal", votes: 39, severity: "high", people: 80 },
  { id: 6, title: "Stray dog pack near residential park chasing children", category: "animals", location: "Vasant Kunj, Delhi", votes: 27, severity: "medium", people: 35 },
];

const LANG_SPEECH_MAP = { en: "en-IN", hi: "hi-IN", ta: "ta-IN" };

// Verified against official/government sources as of June 2026. National numbers
// are stable govt helplines. City civic numbers are a small starter sample for
// the 3 cities already used in the demo data — see README for how to extend
// this per deployment city, since civic helplines vary by municipality.
const NATIONAL_HELPLINES = [
  { number: "112", labelKey: "hl_emergency" },
  { number: "1930", labelKey: "hl_cyber" },
  { number: "1915", labelKey: "hl_consumer" },
  { number: "1098", labelKey: "hl_child" },
  { number: "14567", labelKey: "hl_senior" },
  { number: "181", labelKey: "hl_women" },
];

const CITY_HELPLINES = [
  { city: "Bengaluru, Karnataka", number: "1533" },
  { city: "Delhi (MCD)", number: "155305" },
  { city: "Chennai, Tamil Nadu", number: "1913" },
];

/* ============================== HELPERS ============================== */

function passwordChecks(pw) {
  return {
    len: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    num: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
  };
}

function formatINR(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function todayDDMMYYYY() {
  const d = new Date();
  return `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()}`;
}

function initialsOf(name) {
  return (name || "U").trim().slice(0, 2).toUpperCase();
}

/* ============================== GLOBAL STYLE (custom keyframes) ============================== */

function PremiumStyles() {
  return (
    <style>{`
      @keyframes auraFadeInUp { from { opacity:0; transform: translateY(14px) scale(0.97); } to { opacity:1; transform: translateY(0) scale(1); } }
      .aura-fade-in { animation: auraFadeInUp 0.35s ease-out; }
      @keyframes auraShimmer { 0% { transform: translateX(-160%) skewX(-15deg); } 100% { transform: translateX(220%) skewX(-15deg); } }
      .aura-shimmer { position: relative; overflow: hidden; }
      .aura-shimmer::after {
        content: ''; position: absolute; top: 0; left: 0; height: 100%; width: 35%;
        background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
        animation: auraShimmer 2.6s ease-in-out infinite;
        pointer-events: none;
      }
      @keyframes auraFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
      .aura-float { animation: auraFloat 5s ease-in-out infinite; }
      @keyframes auraSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .aura-spin-slow { animation: auraSpinSlow 16s linear infinite; }
      @keyframes auraPulseRing { 0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.25); } 100% { box-shadow: 0 0 0 10px rgba(255,255,255,0); } }
      .aura-pulse-ring { animation: auraPulseRing 1.8s ease-out infinite; }
    `}</style>
  );
}

/* ============================== SHARED UI ============================== */

function Particles({ theme }) {
  const th = THEMES[theme];
  const colorClass = th.accent.replace("text-", "bg-");
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLE_POS.map(([l, tp, s], i) => (
        <div key={i} className={`absolute rounded-full ${colorClass} opacity-40 aura-float`}
          style={{ left: `${l}%`, top: `${tp}%`, width: s * 2, height: s * 2, animationDelay: `${i * 0.35}s`, animationDuration: `${4 + (i % 4)}s` }} />
      ))}
    </div>
  );
}

function AnimatedBackground({ theme }) {
  const th = THEMES[theme];
  return (
    <div className={`fixed inset-0 -z-10 overflow-hidden ${th.bg}`}>
      <div className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl ${th.blob1} animate-pulse`} style={{ animationDuration: "6s" }} />
      <div className={`absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${th.blob2} animate-pulse`} style={{ animationDuration: "8s" }} />
      <div className={`absolute bottom-0 left-1/4 w-80 h-80 rounded-full blur-3xl ${th.blob1} opacity-60 animate-pulse`} style={{ animationDuration: "10s" }} />
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
      <Particles theme={theme} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
}

function GlassPanel({ children, theme, className = "" }) {
  const th = THEMES[theme];
  return (
    <div className={`backdrop-blur-xl ${th.panel} border rounded-3xl ${th.glow} transition-all duration-500 ${className}`}>
      {children}
    </div>
  );
}

function CursorOverlay({ style, theme }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const th = THEMES[theme];
  useEffect(() => {
    if (style === "default") return;
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [style]);
  if (style === "default") return null;
  const colorClass = th.accent.replace("text-", "bg-");
  return (
    <div className="fixed pointer-events-none z-[100] transition-transform duration-75 ease-out" style={{ left: pos.x, top: pos.y, transform: "translate(-50%,-50%)" }}>
      {style === "glow" && <div className={`w-3 h-3 rounded-full ${colorClass} shadow-[0_0_20px_currentColor]`} />}
      {style === "ring" && <div className={`w-8 h-8 rounded-full border-2 ${th.accent.replace("text-", "border-")} animate-ping`} style={{ animationDuration: "1.4s" }} />}
    </div>
  );
}

function Field({ icon: Icon, theme, ...props }) {
  const th = THEMES[theme];
  return (
    <div className="relative">
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
      <input {...props} className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-3 text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:ring-2 ${th.ring}`} />
    </div>
  );
}

function PrimaryButton({ theme, children, className = "", shimmer = true, ...props }) {
  const th = THEMES[theme];
  return (
    <button {...props} className={`${th.btn} ${shimmer ? "aura-shimmer" : ""} text-white font-semibold rounded-xl py-3 px-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 ${className}`}>
      {children}
    </button>
  );
}

/* ====================== VOICE INPUT / OUTPUT ====================== */

function VoiceMicButton({ theme, lang, onResult, t }) {
  const [listening, setListening] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const th = THEMES[theme];

  function start() {
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) { setUnsupported(true); return; }
    const rec = new SR();
    rec.lang = LANG_SPEECH_MAP[lang] || "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => { onResult(e.results[0][0].transcript); setListening(false); };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    setListening(true);
    try { rec.start(); } catch { setListening(false); }
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <button type="button" onClick={start} title={t.speak_hint}
        className={`flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 ${listening ? `${th.chip} border aura-pulse-ring` : "border-white/15 text-white/50 hover:text-white/90 hover:border-white/30"}`}>
        <Mic className="w-4 h-4" />
      </button>
      {listening && <span className={`text-[10px] ${th.accent}`}>{t.listening}</span>}
      {unsupported && <span className="text-[10px] text-red-400 text-center max-w-[5rem]">{t.voice_unsupported}</span>}
    </div>
  );
}

function SpeakButton({ text, lang, theme, label, t }) {
  const th = THEMES[theme];
  const [speaking, setSpeaking] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  function pickVoice(targetLang) {
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const exact = voices.find(v => v.lang?.toLowerCase() === targetLang.toLowerCase());
    if (exact) return exact;
    const prefix = targetLang.split("-")[0];
    const partial = voices.find(v => v.lang?.toLowerCase().startsWith(prefix));
    return partial || null;
  }

  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setUnsupported(true);
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const targetLang = LANG_SPEECH_MAP[lang] || "en-IN";
    const fire = () => {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = targetLang;
      const voice = pickVoice(targetLang);
      if (voice) utter.voice = voice;
      utter.rate = 0.98;
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    };
    // Chrome has a known race condition where speak() right after cancel()
    // can be silently dropped — a short delay reliably avoids it.
    window.speechSynthesis.cancel();
    setTimeout(fire, 60);
  }

  return (
    <div className="inline-flex items-center gap-2">
      <button type="button" onClick={speak} className={`inline-flex items-center gap-1 text-[11px] ${speaking ? th.accent : th.accent2} hover:underline shrink-0`}>
        <Volume2 className={`w-3 h-3 ${speaking ? "animate-pulse" : ""}`} /> {speaking ? (t?.speaking || "Speaking…") : label}
      </button>
      {unsupported && <span className="text-[10px] text-red-400">{t?.voice_unsupported}</span>}
    </div>
  );
}

/* ============================== AUTH SHARED SHELL ============================== */

function MiniTopBar({ theme, lang, onCycleLang, onOpenSettings }) {
  const th = THEMES[theme];
  return (
    <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
      <button type="button" onClick={onCycleLang} title="Change language"
        className={`flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full border border-white/15 text-white/70 hover:border-white/30 transition-colors`}>
        <Globe className="w-3.5 h-3.5" /> {lang.toUpperCase()}
      </button>
      <button type="button" onClick={onOpenSettings} title="Settings"
        className="flex items-center justify-center w-8 h-8 rounded-full border border-white/15 text-white/70 hover:border-white/30 transition-colors">
        <Settings className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function AuthShell({ theme, lang, onCycleLang, onOpenSettings, t, children }) {
  const th = THEMES[theme];
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <AnimatedBackground theme={theme} />
      <MiniTopBar theme={theme} lang={lang} onCycleLang={onCycleLang} onOpenSettings={onOpenSettings} />
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center gap-2 mb-2 relative">
            <div className={`absolute w-11 h-11 rounded-full border ${th.accent.replace("text-", "border-")} opacity-40 aura-spin-slow`} style={{ borderStyle: "dashed" }} />
            <Sparkles className={`w-6 h-6 ${th.accent} relative z-10`} />
            <span className="text-2xl font-bold text-white tracking-tight relative z-10">AuraLocal</span>
          </div>
          <p className="text-white/50 text-sm">{t.tagline}</p>
        </div>
        <GlassPanel theme={theme} className="p-7">{children}</GlassPanel>
      </div>
    </div>
  );
}

/* ============================== AUTH PAGES ============================== */

function PasswordField({ value, onChange, theme, placeholder, showStrength, t }) {
  const [show, setShow] = useState(false);
  const checks = passwordChecks(value);
  const th = THEMES[theme];
  return (
    <div>
      <div className="relative">
        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input type={show ? "text" : "password"} value={value} onChange={onChange} placeholder={placeholder}
          className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:ring-2 ${th.ring}`} />
        <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70">
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {showStrength && value.length > 0 && (
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-xs">
          {[["req_len", checks.len], ["req_upper", checks.upper], ["req_num", checks.num], ["req_special", checks.special]].map(([key, ok]) => (
            <div key={key} className={`flex items-center gap-1 ${ok ? th.accent : "text-white/35"}`}>
              {ok ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
              <span>{t[key]}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LoginPage({ theme, t, lang, onCycleLang, onOpenSettings, onLogin, goTo }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const th = THEMES[theme];

  function submit(e) {
    e.preventDefault();
    onLogin(email.trim() || "demo@auralocal.in");
  }

  return (
    <AuthShell theme={theme} t={t} lang={lang} onCycleLang={onCycleLang} onOpenSettings={onOpenSettings}>
      <h1 className="text-xl font-bold text-white mb-1">{t.login_title}</h1>
      <p className="text-white/45 text-sm mb-6">{t.login_subtitle}</p>
      <div className="space-y-4">
        <Field icon={Mail} theme={theme} type="text" placeholder={t.email} value={email} onChange={e => setEmail(e.target.value)} />
        <PasswordField value={password} onChange={e => setPassword(e.target.value)} theme={theme} placeholder={t.password} t={t} />
        <div className="text-right">
          <button type="button" onClick={() => goTo("forgot")} className={`text-xs ${th.accent} hover:underline`}>{t.forgot_password}</button>
        </div>
        <PrimaryButton theme={theme} type="button" onClick={submit} className="w-full">{t.login_button}</PrimaryButton>
      </div>
      <p className="text-center text-white/45 text-sm mt-6">
        {t.no_account}{" "}
        <button onClick={() => goTo("register")} className={`${th.accent} font-medium hover:underline`}>{t.register_link}</button>
      </p>
    </AuthShell>
  );
}

function RegisterPage({ theme, t, lang, onCycleLang, onOpenSettings, onRegister, goTo }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const checks = passwordChecks(form.password);
  const th = THEMES[theme];

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please enter your full name.");
    if (!form.email.trim()) return setError("Please enter your email address.");
    if (!(checks.len && checks.upper && checks.num && checks.special)) return setError("Password doesn't meet all the requirements above.");
    if (form.password !== form.confirm) return setError("Passwords don't match.");
    setError("");
    onRegister(form);
  }

  return (
    <AuthShell theme={theme} t={t} lang={lang} onCycleLang={onCycleLang} onOpenSettings={onOpenSettings}>
      <h1 className="text-xl font-bold text-white mb-1">{t.register_title}</h1>
      <p className="text-white/45 text-sm mb-6">{t.register_subtitle}</p>
      <div className="space-y-4">
        <Field icon={User} theme={theme} placeholder={t.full_name} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <Field icon={Mail} theme={theme} type="text" placeholder={t.email} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <div className="relative">
          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <span className="absolute left-10 top-1/2 -translate-y-1/2 text-white/40 text-sm">+91</span>
          <input type="text" inputMode="numeric" maxLength={10} placeholder={t.phone} value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
            className={`w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-[4.2rem] pr-3 text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:ring-2 ${th.ring}`} />
        </div>
        <PasswordField value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} theme={theme} placeholder={t.password} showStrength t={t} />
        <PasswordField value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} theme={theme} placeholder={t.confirm_password} t={t} />
        {form.confirm.length > 0 && form.confirm !== form.password && (
          <p className="text-red-400 text-xs flex items-center gap-1"><X className="w-3 h-3" /> Passwords don't match</p>
        )}
        {error && <p className="text-red-400 text-xs flex items-center gap-1 bg-red-500/10 border border-red-400/20 rounded-lg px-3 py-2"><X className="w-3 h-3 shrink-0" /> {error}</p>}
        <PrimaryButton theme={theme} type="button" onClick={submit} className="w-full">{t.register_button}</PrimaryButton>
      </div>
      <p className="text-center text-white/45 text-sm mt-6">
        {t.have_account}{" "}
        <button onClick={() => goTo("login")} className={`${th.accent} font-medium hover:underline`}>{t.login_link}</button>
      </p>
    </AuthShell>
  );
}

function ForgotPasswordPage({ theme, t, lang, onCycleLang, onOpenSettings, goTo }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [pw, setPw] = useState("");
  const th = THEMES[theme];
  return (
    <AuthShell theme={theme} t={t} lang={lang} onCycleLang={onCycleLang} onOpenSettings={onOpenSettings}>
      <button onClick={() => goTo("login")} className="flex items-center gap-1 text-white/40 hover:text-white/70 text-xs mb-4">
        <ArrowLeft className="w-3.5 h-3.5" /> {t.back_to_login}
      </button>
      <h1 className="text-xl font-bold text-white mb-1">{t.forgot_title}</h1>
      <p className="text-white/45 text-sm mb-6">{t.forgot_subtitle}</p>
      {step === 1 && (
        <div className="space-y-4">
          <Field icon={Mail} theme={theme} type="text" placeholder={t.email} value={email} onChange={e => setEmail(e.target.value)} />
          <PrimaryButton theme={theme} type="button" onClick={() => setStep(2)} className="w-full">{t.send_otp}</PrimaryButton>
        </div>
      )}
      {step === 2 && (
        <div className="space-y-4">
          <p className={`text-xs ${th.accent} bg-white/5 rounded-lg p-3`}>{t.otp_sent}</p>
          <Field icon={ShieldCheck} theme={theme} placeholder={t.enter_otp} value={otp} onChange={e => setOtp(e.target.value)} />
          <PrimaryButton theme={theme} type="button" onClick={() => setStep(3)} className="w-full">{t.reset_password}</PrimaryButton>
        </div>
      )}
      {step === 3 && (
        <div className="space-y-4">
          <PasswordField value={pw} onChange={e => setPw(e.target.value)} theme={theme} placeholder={t.new_password} showStrength t={t} />
          <PrimaryButton theme={theme} type="button" onClick={() => goTo("login")} className="w-full">{t.reset_password}</PrimaryButton>
        </div>
      )}
    </AuthShell>
  );
}

/* ============================== SETTINGS PANEL ============================== */

function SettingsPanel({ open, onClose, theme, setTheme, lang, setLang, cursorStyle, setCursorStyle, t }) {
  if (!open) return null;
  const th = THEMES[theme];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="w-full max-w-md">
        <GlassPanel theme={theme} className="p-6 max-h-[85vh] overflow-y-auto aura-fade-in">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><Settings className="w-5 h-5" />{t.settings_title}</h2>
            <button onClick={onClose} className="text-white/40 hover:text-white/80"><X className="w-5 h-5" /></button>
          </div>

          <div className="mb-6">
            <p className="text-white/50 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5"><Palette className="w-3.5 h-3.5" />{t.theme}</p>
            <div className="grid grid-cols-2 gap-2.5">
              {THEME_KEYS.map(key => (
                <button key={key} onClick={() => setTheme(key)}
                  className={`rounded-xl p-3 text-left text-xs font-medium text-white border transition-all duration-300 ${THEMES[key].bg} ${key === theme ? `${th.ring} ring-2 scale-[1.02]` : "border-white/10 hover:border-white/30"}`}>
                  {t["theme_" + key]}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-white/50 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" />{t.language}</p>
            <div className="grid grid-cols-3 gap-2">
              {[["en", "English"], ["hi", "हिन्दी"], ["ta", "தமிழ்"]].map(([code, label]) => (
                <button key={code} onClick={() => setLang(code)}
                  className={`rounded-xl py-2.5 text-sm font-medium border transition-all duration-300 ${code === lang ? `${th.chip} border` : "border-white/10 text-white/60 hover:border-white/30"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white/50 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5"><MousePointer2 className="w-3.5 h-3.5" />{t.cursor}</p>
            <div className="space-y-2">
              {[["default", t.cursor_default], ["glow", t.cursor_glow], ["ring", t.cursor_ring]].map(([code, label]) => (
                <button key={code} onClick={() => setCursorStyle(code)}
                  className={`w-full rounded-xl py-2.5 px-3 text-sm font-medium border flex items-center justify-between transition-all duration-300 ${code === cursorStyle ? `${th.chip} border` : "border-white/10 text-white/60 hover:border-white/30"}`}>
                  {label} {code === cursorStyle && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

/* ============================== ACCOUNT PANEL ============================== */

function AccountPanel({ open, onClose, theme, user, onUpdateUser, onLogout, t }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });
  const th = THEMES[theme];

  useEffect(() => {
    if (user) setForm({ name: user.name || "", phone: user.phone || "" });
  }, [user, open]);

  if (!open || !user) return null;

  function save() {
    onUpdateUser({ ...user, name: form.name.trim() || user.name, phone: form.phone });
    setEditing(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="w-full max-w-md">
        <GlassPanel theme={theme} className="p-6 aura-fade-in">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><User className="w-5 h-5" />{t.my_account}</h2>
            <button onClick={onClose} className="text-white/40 hover:text-white/80"><X className="w-5 h-5" /></button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className={`w-16 h-16 rounded-full ${th.btn} flex items-center justify-center text-white font-bold text-lg shrink-0`}>
                {initialsOf(user.name)}
              </div>
              {user.premium && (
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full ${th.chip} border flex items-center justify-center`}>
                  <Crown className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
            <div>
              <p className="text-white font-semibold">{user.name}</p>
              <span className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full border ${th.chip} mt-1`}>
                {user.premium ? <Crown className="w-3 h-3" /> : null} {user.premium ? t.premium_label : t.free_member}
              </span>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div>
              <label className="text-white/40 text-xs">{t.full_name}</label>
              {editing ? (
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  className={`w-full mt-1 bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white outline-none focus:ring-2 ${th.ring}`} />
              ) : <p className="text-white text-sm mt-0.5">{user.name}</p>}
            </div>
            <div>
              <label className="text-white/40 text-xs">{t.email}</label>
              <p className="text-white/70 text-sm mt-0.5">{user.email}</p>
            </div>
            <div>
              <label className="text-white/40 text-xs">{t.phone}</label>
              {editing ? (
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                  className={`w-full mt-1 bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white outline-none focus:ring-2 ${th.ring}`} />
              ) : <p className="text-white text-sm mt-0.5">{user.phone ? "+91 " + user.phone : "—"}</p>}
            </div>
            <div>
              <label className="text-white/40 text-xs">{t.member_since}</label>
              <p className="text-white/70 text-sm mt-0.5">{user.joined}</p>
            </div>
          </div>

          {editing ? (
            <div className="grid grid-cols-2 gap-3 mb-3">
              <button onClick={() => setEditing(false)} className="rounded-xl py-2.5 border border-white/15 text-white/70 hover:bg-white/5 text-sm font-medium transition-colors">{t.cancel}</button>
              <PrimaryButton theme={theme} type="button" onClick={save} className="text-sm">{t.save}</PrimaryButton>
            </div>
          ) : (
            <button onClick={() => setEditing(true)} className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 border ${th.chip} text-sm font-medium mb-3 transition-colors`}>
              <Pencil className="w-3.5 h-3.5" /> {t.edit}
            </button>
          )}

          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 text-red-400 hover:text-red-300 text-sm py-2 transition-colors">
            <LogOut className="w-4 h-4" /> {t.nav_logout}
          </button>
        </GlassPanel>
      </div>
    </div>
  );
}

/* ============================== HELPLINES MODAL ============================== */

function HelplinesModal({ open, onClose, theme, t }) {
  if (!open) return null;
  const th = THEMES[theme];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="w-full max-w-md">
        <GlassPanel theme={theme} className="p-6 max-h-[85vh] overflow-y-auto aura-fade-in">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2"><PhoneCall className="w-5 h-5" />{t.helplines_title}</h2>
            <button onClick={onClose} className="text-white/40 hover:text-white/80"><X className="w-5 h-5" /></button>
          </div>

          <p className="text-white/50 text-xs uppercase tracking-wider mb-3">{t.hl_national}</p>
          <div className="space-y-2 mb-6">
            {NATIONAL_HELPLINES.map(h => (
              <a key={h.number} href={`tel:${h.number}`}
                className={`flex items-center justify-between rounded-xl border border-white/10 px-3.5 py-2.5 hover:border-white/30 transition-colors`}>
                <span className="text-white/80 text-sm">{t[h.labelKey]}</span>
                <span className={`flex items-center gap-1.5 text-sm font-bold ${th.accent}`}>
                  <Phone className="w-3.5 h-3.5" /> {h.number}
                </span>
              </a>
            ))}
          </div>

          <p className="text-white/50 text-xs uppercase tracking-wider mb-3">{t.hl_city_sample}</p>
          <div className="space-y-2 mb-5">
            {CITY_HELPLINES.map(h => (
              <a key={h.city} href={`tel:${h.number}`}
                className={`flex items-center justify-between rounded-xl border border-white/10 px-3.5 py-2.5 hover:border-white/30 transition-colors`}>
                <span className="text-white/70 text-sm">{h.city}</span>
                <span className={`flex items-center gap-1.5 text-sm font-bold ${th.accent2}`}>
                  <Phone className="w-3.5 h-3.5" /> {h.number}
                </span>
              </a>
            ))}
          </div>

          <p className="text-white/35 text-[11px] leading-relaxed">{t.hl_disclaimer}</p>
        </GlassPanel>
      </div>
    </div>
  );
}

/* ============================== PREMIUM MODAL ============================== */

function PremiumModal({ open, onClose, onSubscribe, theme, t }) {
  const [plan, setPlan] = useState("monthly");
  if (!open) return null;
  const th = THEMES[theme];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg aura-fade-in">
        <GlassPanel theme={theme} className="p-7 relative overflow-hidden">
          <div className={`absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl ${th.blob1}`} />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Crown className={`w-6 h-6 ${th.accent}`} />
              <h2 className="text-xl font-bold text-white">{t.premium_title}</h2>
            </div>
            <p className="text-white/50 text-sm mb-5">{t.premium_subtitle}</p>
            <div className="space-y-2.5 mb-6">
              {[t.premium_f1, t.premium_f2, t.premium_f3].map((f, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm text-white/80">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${th.chip} border shrink-0`}><Check className="w-3 h-3" /></div>
                  {f}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button onClick={() => setPlan("monthly")} className={`rounded-xl p-4 text-left border transition-all duration-300 ${plan === "monthly" ? `${th.chip} border` : "border-white/10 text-white/60"}`}>
                <p className="text-xs uppercase tracking-wide opacity-70">{t.monthly}</p>
                <p className="text-xl font-bold text-white flex items-center">{formatINR(299)}<span className="text-xs font-normal opacity-60">{t.per_month}</span></p>
              </button>
              <button onClick={() => setPlan("yearly")} className={`relative rounded-xl p-4 text-left border transition-all duration-300 ${plan === "yearly" ? `${th.chip} border` : "border-white/10 text-white/60"}`}>
                <span className={`absolute -top-2 right-3 text-[10px] px-2 py-0.5 rounded-full ${th.btn} text-white font-semibold`}>{t.save_pct}</span>
                <p className="text-xs uppercase tracking-wide opacity-70">{t.yearly}</p>
                <p className="text-xl font-bold text-white flex items-center">{formatINR(2999)}<span className="text-xs font-normal opacity-60">{t.per_year}</span></p>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <PrimaryButton theme={theme} onClick={() => onSubscribe(plan, "upi")} className="flex items-center justify-center gap-2 text-sm">
                <Wallet className="w-4 h-4" /> {t.pay_upi}
              </PrimaryButton>
              <button onClick={() => onSubscribe(plan, "card")} className="rounded-xl py-3 px-4 border border-white/15 text-white/80 hover:bg-white/5 flex items-center justify-center gap-2 text-sm font-medium transition-all duration-300">
                <CreditCard className="w-4 h-4" /> {t.pay_card}
              </button>
            </div>
            <button onClick={onClose} className="w-full text-center text-white/40 hover:text-white/70 text-xs py-2 transition-colors">{t.not_interested}</button>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

/* ============================== DASHBOARD ============================== */

function Navbar({ theme, t, user, onOpenSettings, onOpenAccount, onOpenHelplines }) {
  const th = THEMES[theme];
  return (
    <div className="sticky top-0 z-30 backdrop-blur-xl bg-black/20 border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className={`w-5 h-5 ${th.accent}`} />
          <span className="font-bold text-white">AuraLocal</span>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${th.chip} ml-1`}>{user.premium ? t.premium_label : t.free_member}</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onOpenHelplines} title={t.helplines_title} className="text-white/60 hover:text-white transition-colors"><PhoneCall className="w-5 h-5" /></button>
          <button onClick={onOpenSettings} className="text-white/60 hover:text-white transition-colors"><Settings className="w-5 h-5" /></button>
          <button onClick={onOpenAccount} className="relative">
            <div className={`w-9 h-9 rounded-full ${th.btn} flex items-center justify-center text-white text-xs font-bold hover:scale-105 transition-transform`}>
              {initialsOf(user.name)}
            </div>
            {user.premium && (
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ${th.chip} border flex items-center justify-center`}>
                <Crown className="w-2.5 h-2.5" />
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function ReportForm({ theme, t, lang, onSubmit }) {
  const [form, setForm] = useState({ title: "", category: "waste", state: INDIAN_STATES[0], city: "", desc: "", severity: "medium", people: "25" });
  const th = THEMES[theme];

  function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form);
    setForm({ ...form, title: "", desc: "" });
  }

  return (
    <GlassPanel theme={theme} className="p-5">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Plus className={`w-4 h-4 ${th.accent}`} />{t.report_issue}</h3>
      <div className="space-y-3">
        <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder={t.issue_title}
          className={`w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-white placeholder:text-white/30 outline-none focus:ring-2 ${th.ring}`} />
        <div className="grid grid-cols-2 gap-3">
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
            className={`bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-white outline-none focus:ring-2 ${th.ring}`}>
            {CATEGORIES.map(c => <option key={c.key} value={c.key} className="bg-zinc-900">{t["cat_" + c.key]}</option>)}
          </select>
          <select value={form.state} onChange={e => setForm({ ...form, state: e.target.value })}
            className={`bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-white outline-none focus:ring-2 ${th.ring}`}>
            {INDIAN_STATES.map(s => <option key={s} value={s} className="bg-zinc-900">{s}</option>)}
          </select>
        </div>
        <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder={t.city}
          className={`w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-white placeholder:text-white/30 outline-none focus:ring-2 ${th.ring}`} />
        <div className="grid grid-cols-2 gap-3">
          <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}
            className={`bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-white outline-none focus:ring-2 ${th.ring}`}>
            {SEVERITY.map(s => <option key={s} value={s} className="bg-zinc-900">{t.severity}: {SEV_LABEL[lang][s]}</option>)}
          </select>
          <input type="text" inputMode="numeric" value={form.people} onChange={e => setForm({ ...form, people: e.target.value.replace(/\D/g, "").slice(0, 5) })}
            placeholder={t.people_affected}
            className={`bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-white placeholder:text-white/30 outline-none focus:ring-2 ${th.ring}`} />
        </div>
        <div className="flex gap-2 items-start">
          <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder={t.issue_description} rows={2}
            className={`flex-1 bg-white/5 border border-white/10 rounded-xl py-2.5 px-3.5 text-white placeholder:text-white/30 outline-none focus:ring-2 resize-none ${th.ring}`} />
          <VoiceMicButton theme={theme} lang={lang} t={t} onResult={(text) => setForm(f => ({ ...f, desc: (f.desc ? f.desc + " " : "") + text }))} />
        </div>
        <PrimaryButton theme={theme} type="button" onClick={submit} className="w-full text-sm">{t.submit_issue}</PrimaryButton>
      </div>
    </GlassPanel>
  );
}

function IssueCard({ issue, theme, t, lang, onUpvote }) {
  const th = THEMES[theme];
  const cat = CATEGORIES.find(c => c.key === issue.category) || CATEGORIES[0];
  const Icon = cat.icon;
  const aiText = buildSolution(issue.category, issue.severity, issue.people, lang);
  return (
    <GlassPanel theme={theme} className="p-4 hover:scale-[1.01] transition-transform duration-300">
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${th.chip} border`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-medium text-sm">{issue.title}</p>
          <p className="text-white/40 text-xs flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{issue.location}</p>
          <div className="mt-2.5 flex items-start gap-1.5 text-xs text-white/55 bg-white/5 rounded-lg p-2.5">
            <Bot className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${th.accent2}`} />
            <div className="flex-1">
              <span className={`font-medium ${th.accent2}`}>{t.ai_solution}: </span>{aiText}
              <div className="mt-1.5"><SpeakButton text={aiText} lang={lang} theme={theme} label={t.listen} t={t} /></div>
            </div>
          </div>
        </div>
        <button onClick={onUpvote} className={`flex flex-col items-center px-2.5 py-1.5 rounded-lg border ${th.chip} hover:scale-105 transition-transform duration-200 shrink-0`}>
          <ChevronRight className="w-3.5 h-3.5 -rotate-90" />
          <span className="text-xs font-bold">{issue.votes}</span>
        </button>
      </div>
    </GlassPanel>
  );
}

function Dashboard({ theme, t, lang, user, issues, onAddIssue, onUpvote, daysActive, onTimeTravel, onOpenSettings, onOpenAccount, onOpenHelplines }) {
  const th = THEMES[theme];
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground theme={theme} />
      <Navbar theme={theme} t={t} user={user} onOpenSettings={onOpenSettings} onOpenAccount={onOpenAccount} onOpenHelplines={onOpenHelplines} />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <GlassPanel theme={theme} className="p-6 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white">{t.welcome_back}, {user.name}</h1>
            <p className="text-white/40 text-xs mt-1">{t.member_since} {user.joined}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className={`text-2xl font-bold ${th.accent}`}>{daysActive}</p>
              <p className="text-white/40 text-[10px] uppercase tracking-wide">{t.days_active}</p>
            </div>
            <button onClick={onTimeTravel} className="flex items-center gap-1.5 text-xs border border-white/15 hover:bg-white/5 rounded-full px-3.5 py-2 text-white/70 transition-colors">
              <Zap className="w-3.5 h-3.5" /> {t.time_travel}
            </button>
          </div>
        </GlassPanel>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <ReportForm theme={theme} t={t} lang={lang} onSubmit={onAddIssue} />
          </div>
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-white/70 text-sm font-semibold uppercase tracking-wide px-1">{t.recent_issues}</h3>
            {issues.map(issue => (
              <IssueCard key={issue.id} issue={issue} theme={theme} t={t} lang={lang} onUpvote={() => onUpvote(issue.id)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== APP ROOT ============================== */

export default function App() {
  const [page, setPage] = useState("login");
  const [theme, setTheme] = useState("midnight");
  const [lang, setLang] = useState("en");
  const [cursorStyle, setCursorStyle] = useState("default");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [helplinesOpen, setHelplinesOpen] = useState(false);
  const [premiumOpen, setPremiumOpen] = useState(false);
  const [premiumDeclined, setPremiumDeclined] = useState(false);
  const [user, setUser] = useState(null);
  const [daysActive, setDaysActive] = useState(0);
  const [issues, setIssues] = useState(SEED_ISSUES);

  const t = T[lang];

  useEffect(() => {
    document.body.style.cursor = cursorStyle !== "default" ? "none" : "auto";
    return () => { document.body.style.cursor = "auto"; };
  }, [cursorStyle]);

  // Warm up the speech-synthesis voice list early — some browsers return an
  // empty voices array on the very first call otherwise, which can make the
  // first "Listen" tap appear to do nothing.
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  useEffect(() => {
    if (daysActive >= 7 && user && !user.premium && !premiumDeclined) setPremiumOpen(true);
  }, [daysActive, user, premiumDeclined]);

  function cycleLang() {
    setLang(l => (l === "en" ? "hi" : l === "hi" ? "ta" : "en"));
  }

  function handleLogin(email) {
    setUser({ name: email.split("@")[0], email, premium: false, joined: todayDDMMYYYY() });
    setPage("dashboard");
  }

  function handleRegister(form) {
    setUser({ name: form.name, email: form.email, phone: form.phone, premium: false, joined: todayDDMMYYYY() });
    setPage("dashboard");
  }

  function handleLogout() {
    setUser(null);
    setDaysActive(0);
    setPremiumDeclined(false);
    setAccountOpen(false);
    setPage("login");
  }

  function handleUpdateUser(updated) {
    setUser(updated);
  }

  function handleAddIssue(form) {
    const newIssue = {
      id: Date.now(),
      title: form.title,
      category: form.category,
      location: `${form.city ? form.city + ", " : ""}${form.state}`,
      votes: 1,
      severity: form.severity,
      people: form.people || "10",
    };
    setIssues([newIssue, ...issues]);
  }

  function handleUpvote(id) {
    setIssues(issues.map(i => (i.id === id ? { ...i, votes: i.votes + 1 } : i)));
  }

  function handleSubscribe(plan, method) {
    setUser({ ...user, premium: true });
    setPremiumOpen(false);
  }

  function handleDeclinePremium() {
    setPremiumOpen(false);
    setPremiumDeclined(true);
  }

  return (
    <div className="font-sans" style={{ fontFamily: "'Inter','Poppins',sans-serif" }}>
      <PremiumStyles />
      <CursorOverlay style={cursorStyle} theme={theme} />

      {page === "login" && (
        <LoginPage theme={theme} t={t} lang={lang} onCycleLang={cycleLang} onOpenSettings={() => setSettingsOpen(true)} onLogin={handleLogin} goTo={setPage} />
      )}
      {page === "register" && (
        <RegisterPage theme={theme} t={t} lang={lang} onCycleLang={cycleLang} onOpenSettings={() => setSettingsOpen(true)} onRegister={handleRegister} goTo={setPage} />
      )}
      {page === "forgot" && (
        <ForgotPasswordPage theme={theme} t={t} lang={lang} onCycleLang={cycleLang} onOpenSettings={() => setSettingsOpen(true)} goTo={setPage} />
      )}
      {page === "dashboard" && user && (
        <Dashboard
          theme={theme} t={t} lang={lang} user={user} issues={issues}
          onAddIssue={handleAddIssue} onUpvote={handleUpvote}
          daysActive={daysActive} onTimeTravel={() => setDaysActive(d => d + 7)}
          onOpenSettings={() => setSettingsOpen(true)} onOpenAccount={() => setAccountOpen(true)} onOpenHelplines={() => setHelplinesOpen(true)}
        />
      )}

      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} theme={theme} setTheme={setTheme} lang={lang} setLang={setLang} cursorStyle={cursorStyle} setCursorStyle={setCursorStyle} t={t} />
      <AccountPanel open={accountOpen} onClose={() => setAccountOpen(false)} theme={theme} user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} t={t} />
      <HelplinesModal open={helplinesOpen} onClose={() => setHelplinesOpen(false)} theme={theme} t={t} />
      <PremiumModal open={premiumOpen} onClose={handleDeclinePremium} onSubscribe={handleSubscribe} theme={theme} t={t} />
    </div>
  );
}
