// Fictional data. Edit freely.
//
// Photo sources (Pexels, free for personal and commercial use, no attribution needed):
//   apt after    https://www.pexels.com/photo/interior-design-of-a-house-1571460/
//   apt before   https://www.pexels.com/photo/interior-of-room-under-renovation-with-window-frames-5691507/
//   villa after  https://www.pexels.com/photo/classic-luxury-living-room-interior-with-sunlight-33296839/
//   villa before https://www.pexels.com/photo/modern-suburban-house-under-construction-39494021/
//   office after https://www.pexels.com/photo/modern-workspace-with-new-furniture-7534172/
//   office before https://www.pexels.com/photo/interior-of-an-empty-modern-room-18041821/
// License: https://www.pexels.com/license/
// To use your own photos, put the files next to the site and change the img / imgBefore paths below.
// The photos need an internet connection to load as they are.
const TEXT = {
  ar: {
    skip: "انتقل إلى المحتوى",
    demo: "نموذج تجريبي لشركة خيالية. مفيش بيانات بتتبعت ولا عملاء حقيقيين.",
    brand: "بيت الجودة للتشطيبات", navProjects: "مشاريعنا", navQuote: "اطلب عرض سعر",
    kicker: "تشطيبات وديكور · نموذج تجريبي",
    heroTitle: "تشطيب شقتك من الفكرة للتسليم",
    heroText: "شقق وفيلات ومكاتب. شوف شغل شبه اللي محتاجه، وابعت تفاصيل مشروعك.",
    projectsTitle: "مشاريع مختارة", quoteTitle: "اطلب عرض سعر (تجريبي)",
    fName: "الاسم", fType: "نوع المكان", fArea: "المساحة التقريبية (م²)", fNotes: "تفاصيل إضافية",
    types: ["شقة", "فيلا", "مكتب"], send: "إرسال",
    sentMsg: "ده نموذج تجريبي. مفيش حاجة اتبعتت ولا اتخزنت.",
    footer: "© نموذج تجريبي، الشركة والمشاريع والأرقام خيالية. الصور من Pexels (استخدام مجاني).",
    allProjects: "كل المشاريع", place: "الموقع", area: "المساحة", duration: "مدة التنفيذ",
    weeks: "أسبوع", sqm: "م²", similar: "اطلب عرض سعر لمشروع شبهه",
    viewDetails: "شوف التفاصيل", langBtn: "English", langLabel: "Switch language to English",
    filterAll: "الكل", moreProjects: "مشاريع أخرى",
    statProjects: "مشروع منفذ (خيالي)", statSqm: "م² تم تشطيبها (خيالي)", statYears: "سنين خبرة (خيالي)",
    processTitle: "خطوات العمل",
    steps: [
      { t: "معاينة", d: "نزور المكان ونسجل المقاسات واحتياجاتك." },
      { t: "تصميم", d: "نجهز تصور واضح وخامات وميزانية." },
      { t: "تنفيذ", d: "فريقنا ينفذ وبنبعتلك تحديثات بالصور." },
      { t: "تسليم", d: "نراجع كل التفاصيل ونسلّمك المكان جاهز." }
    ],
    estLabel: "تقدير مبدئي", estNote: "رقم استرشادي تجريبي، مش عرض سعر حقيقي.", currency: "جنيه",
    before: "قبل", after: "بعد", baHint: "اسحب المؤشر للمقارنة (صور مثال)",
    navDash: "لوحة التحكم", dashTitle: "لوحة التحكم (تجريبية)",
    dashActive: "مشاريع شغالة", dashQuotes: "طلبات أسعار الشهر ده", dashRevenue: "إيراد الشهر (خيالي)", dashDone: "متوسط الإنجاز",
    chartTitle: "مشاريع كل شهر (أرقام خيالية)", tableTitle: "أحدث المشاريع",
    colProject: "المشروع", colType: "النوع", colStatus: "الحالة", colProgress: "التقدم",
    statuses: ["تم التسليم", "قيد التنفيذ", "في المراجعة"],
    months: ["يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر"],
    dashNote: "كل الأرقام والبيانات هنا خيالية، للعرض فقط."
  },
  en: {
    skip: "Skip to content",
    demo: "Demo for a fictional company. Nothing is sent and there are no real clients.",
    brand: "Quality House Fit-Out", navProjects: "Our projects", navQuote: "Request a quote",
    kicker: "Fit-out studio · demo",
    heroTitle: "Your space finished, from idea to handover",
    heroText: "Apartments, villas and offices. See work like yours, then send your project details.",
    projectsTitle: "Selected projects", quoteTitle: "Request a quote (demo)",
    fName: "Name", fType: "Property type", fArea: "Approx. area (m²)", fNotes: "Extra details",
    types: ["Apartment", "Villa", "Office"], send: "Send",
    sentMsg: "This is a demo. Nothing was sent or stored.",
    footer: "© Demo only. The company, projects and numbers are fictional. Photos from Pexels (free to use).",
    allProjects: "All projects", place: "Location", area: "Area", duration: "Duration",
    weeks: "weeks", sqm: "m²", similar: "Request a quote for a similar project",
    viewDetails: "View details", langBtn: "العربية", langLabel: "تغيير اللغة إلى العربية",
    filterAll: "All", moreProjects: "More projects",
    statProjects: "projects done (fictional)", statSqm: "m² finished (fictional)", statYears: "years of experience (fictional)",
    processTitle: "How we work",
    steps: [
      { t: "Survey", d: "We visit the space and record measurements and your needs." },
      { t: "Design", d: "We prepare a clear concept, materials and a budget." },
      { t: "Build", d: "Our team builds and sends you progress photos." },
      { t: "Handover", d: "We check every detail and hand over a ready space." }
    ],
    estLabel: "Rough estimate", estNote: "Demo guide number, not a real quote.", currency: "EGP",
    before: "Before", after: "After", baHint: "Drag the handle to compare (example images)",
    navDash: "Dashboard", dashTitle: "Dashboard (demo)",
    dashActive: "Active projects", dashQuotes: "Quote requests this month", dashRevenue: "Monthly revenue (fictional)", dashDone: "Average completion",
    chartTitle: "Projects per month (fictional numbers)", tableTitle: "Latest projects",
    colProject: "Project", colType: "Type", colStatus: "Status", colProgress: "Progress",
    statuses: ["Delivered", "In progress", "In review"],
    months: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    dashNote: "All numbers and data here are fictional, for display only."
  }
};
// Demo guide rates per m² (fictional): apartment, villa, office
const RATES = [4500, 6500, 3800];
// Projects per month (fictional)
const CHART = [3, 5, 4, 6, 4, 7];
const PROJECTS = [
  { id: "apt-modern", color: "#c9b79c", before: "#8d8578", area: 160, weeks: 10, type: 0, status: 1, progress: 65,
    img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imgBefore: "https://images.pexels.com/photos/5691507/pexels-photo-5691507.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ar: { title: "شقة مودرن", place: "التجمع الخامس (خيالي)", desc: "إعادة توزيع الاستقبال وتغيير الأرضيات والإضاءة. النص هنا مثال، اكتب مكانه وصف حقيقي." },
    en: { title: "Modern apartment", place: "New Cairo (fictional)", desc: "New reception layout, floors and lighting. Placeholder text, replace with a real description." } },
  { id: "villa-classic", color: "#a58b6f", before: "#7c7264", area: 420, weeks: 24, type: 1, status: 2, progress: 30,
    img: "https://images.pexels.com/photos/33296839/pexels-photo-33296839.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imgBefore: "https://images.pexels.com/photos/39494021/pexels-photo-39494021.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ar: { title: "فيلا كلاسيك", place: "الشيخ زايد (خيالي)", desc: "تشطيب كامل بتفاصيل جبس ونجارة. النص مثال فقط." },
    en: { title: "Classic villa", place: "Sheikh Zayed (fictional)", desc: "Full finishing with plaster and joinery details. Placeholder text." } },
  { id: "office-light", color: "#8fa3a0", before: "#6f7a74", area: 90, weeks: 6, type: 2, status: 0, progress: 100,
    img: "https://images.pexels.com/photos/7534172/pexels-photo-7534172.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imgBefore: "https://images.pexels.com/photos/18041821/pexels-photo-18041821.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ar: { title: "مكتب شركة ناشئة", place: "المعادي (خيالي)", desc: "مساحة عمل مفتوحة وغرفة اجتماعات. النص مثال فقط." },
    en: { title: "Startup office", place: "Maadi (fictional)", desc: "Open workspace and a meeting room. Placeholder text." } }
];
