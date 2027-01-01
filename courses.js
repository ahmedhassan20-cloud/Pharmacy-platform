/* ============================================================================
   ملف قائمة المواد والمنصات — Pharmacy Platform (الإصدار v1.1)
   ============================================================================
   • كل مرة نضيف ملف جديد، نرفع رقم الإصدار (v1.1 -> v1.2 ...) ليتحدث الأوفلاين تلقائياً.
   ============================================================================ */

(function (global) {
  global.PHARMACY_APP_VERSION = "v1.1";

  global.PHARMACY_COURSES = [
    {
      id: "microbiology",
      title: "Pharmaceutical Microbiology",
      arabicTitle: "الميكروبيولوجيا الصيدلانية",
      code: "PM502",
      accent: "#059669",
      icon: "🦠",
      items: [
        {
          name: "كويزات الدكتور الرسمية (Doctor's Quizzes — 24 سؤال)",
          desc: "كويز الأونلاين (14 MCQ + 3 مقالي) + سؤال المقارنة (Dry vs. Moist Heat) + كويزات المحاضرات الرسمية (نموذج A و B) بإجاباتها النموذجية + PDF",
          file: "micro-doctors-quiz.html",
          badge: "كويزات الدكتور ⭐",
          storageKey: "pm502_doctors_quiz_v1",
          storageType: "docquiz"
        },
        {
          name: "الامتحانات الشاملة (3 امتحانات × 50 درجة)",
          desc: "امتحان المحاضرات 1–5، امتحان 6–11، والامتحان الشامل النهائي — بنظام التدريب الفوري والبابل شيت + تصدير PDF",
          file: "micro-final.html",
          badge: "3 امتحانات شاملة",
          storageKey: "pm502_micro_platform_ultimate_v1",
          storageType: "exams3"
        },
        {
          name: "امتحانات المحاضرات (11 امتحان — 404 سؤال)",
          desc: "امتحان مستقل لكل محاضرة من الـ 11 محاضرة مع بنك الأخطاء والأسئلة المميزة والجدول المرجعي الشامل + PDF",
          file: "micro-11.html",
          badge: "11 محاضرة",
          storageKey: "pm502_11_exams_ultimate_v1",
          storageType: "exams11"
        },
        {
          name: "المعمل والمراجعة التفاعلية (High-Yield Hub)",
          desc: "14 حالة تعقيم، 21 كارت أرقام، 11 مؤشر بصري، خريطة الخلية التفاعلية، رادار Sporicidal، و17 مطب امتحان",
          file: "pm502-revision-hub.html",
          badge: "مراجعة تفاعلية",
          storageKey: "pm502_revision_hub_v2",
          storageType: "hub"
        }
      ]
    },
    {
      id: "phytochemistry",
      title: "Phytochemistry 2",
      arabicTitle: "كيمياء العقاقير 2",
      code: "PHYTO 2",
      accent: "#0f766e",
      icon: "🌿",
      items: []
    },
    {
      id: "pharmacology",
      title: "Pharmacology 2",
      arabicTitle: "علم الأدوية 2",
      code: "PHARMA 2",
      accent: "#0284c7",
      icon: "💊",
      items: []
    }
  ];
})(typeof self !== "undefined" ? self : window);
