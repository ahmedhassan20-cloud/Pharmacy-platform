/* ============================================================================
   ملف قائمة المواد والمنصات — Pharmacy Platform (الإصدار v1.4)
   ============================================================================
   • يجمع كل منصات Microbiology (شاملة كويزات الدكتور) + كل منصات Pharmacology 2.
   • الإصدار مرفوع إلى v1.4 لتحديث الكاش الأوفلاين تلقائياً فوق v1.3.
   ============================================================================ */

(function (global) {
  global.PHARMACY_APP_VERSION = "v1.4";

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
      id: "pharmacology",
      title: "Pharmacology 2",
      arabicTitle: "علم الأدوية 2",
      code: "PHARMA 2",
      accent: "#0284c7",
      icon: "💊",
      items: [
        {
          name: "امتحانات المحاضرات (9 محاضرات — Pharmacology 2)",
          desc: "امتحان مستقل لكل محاضرة من الـ 9 محاضرات بأسئلة عمق وحالات إكلينيكية + بنك الأخطاء والأسئلة المميزة والجدول المرجعي + PDF",
          file: "pharmacology2.html",
          badge: "9 محاضرات",
          storageKey: "pharma_platform_v2_pharmacology2_full",
          storageType: "pharma9"
        },
        {
          name: "الامتحانات الشاملة (3 امتحانات × 50 درجة)",
          desc: "امتحانات شاملة على أجزاء المنهج والامتحان النهائي بنظام التدريب الفوري والبابل شيت + تصدير PDF",
          file: "pharma-final.html",
          badge: "3 امتحانات شاملة",
          storageKey: "pharma_final_v1",
          storageType: "exams3"
        },
        {
          name: "منصة الزتونة والاستثناءات (High-Yield Hub)",
          desc: "تجميعات التداخلات الدوائية، السمّية، موانع الاستخدام، المقارنات الذهبية، وأهم الاستثناءات ومطبّات الامتحان",
          file: "pharma_highyield.html",
          badge: "High-Yield ⭐",
          storageKey: "pharma2_highyield_v1",
          storageType: "pharma_hy"
        },
        {
          name: "محاكي الحالات الإكلينيكية والفلاش كاردز",
          desc: "حالات إكلينيكية تفاعلية + بنك فلاش كاردز للميكانيزمات والآثار الجانبية وموانع الاستخدام مع تتبع الأخطاء",
          file: "pharma_clinical_cards.html",
          badge: "حالات + كروت",
          storageKey: "pharma2_clinical_cards_v1",
          storageType: "pharma_cards"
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
    }
  ];
})(typeof self !== "undefined" ? self : window);
