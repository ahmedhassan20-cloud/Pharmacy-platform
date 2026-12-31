/* ============================================================================
   ملف قائمة المواد والمنصات — Pharmacy Platform (تعديل في 10 ثواني من GitHub)
   ============================================================================
   • لإضافة منصة/امتحان جديد داخل مادة موجودة:
     1. ارفع ملف الـ HTML الجديد في نفس الريبوزيتوري (باسم صغير وبدون مسافات مثل: phyto-1.html).
     2. افتح هذا الملف (courses.js) على GitHub واضغط علامة القلم (Edit ✏️).
     3. انسخ أي سطر داخل items: [ ... ] والصقه تحته، ثم غيّر:
        - name:  الاسم الذي سيظهر على الزرار
        - desc:  وصف قصير تحت الاسم
        - file:  اسم ملف الـ HTML بالضبط
        - badge: شارة صغيرة على الكارت
     4. غيّر رقم الإصدار في السطر التالي (مثلاً من "v1.1" إلى "v1.2") ليتحدث التطبيق أوفلاين عند زملائك تلقائياً.
   ============================================================================ */

(function (global) {
  global.PHARMACY_APP_VERSION = "v1.3";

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
          name: "الامتحانات الشاملة (3 امتحانات × 50 درجة)",
          desc: "امتحان المحاضرات 1–5، امتحان 6–11، والامتحان الشامل النهائي — بنظام التدريب الفوري والبابل شيت + تصدير PDF",
          file: "micro-final.html",
          badge: "3 امتحانات شاملة",
          storageKey: "pm502_micro_platform_ultimate_v1",
          storageType: "exams3"
        },
        {
          name: "امتحانات المحاضرات (11 امتحان — 404 سؤال)",
          desc: "امتحان مستقل لكل محاضرة من الـ 11 محاضرة مع بنك الأخطاء والأسئلة المعلّمة والجدول المرجعي الشامل + PDF",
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
      items: [
        // لإضافة منصات الفايتو بعد رفع ملفاتها، احذف علامتي // من أول السطر:
        // { name: "بنك الاستراكتشرز (Structures)", desc: "التدريب على التعرف على المركبات واستخداماتها", file: "phyto-structures.html", badge: "Structures" },
        // { name: "الاستثناءات (High-Yield Exceptions)", desc: "خلاصة ليلة الامتحان وأهم الاستثناءات والمقارنات", file: "phyto-exceptions.html", badge: "High-Yield" },
        // { name: "امتحانات الفايتو (11 امتحان)", desc: "امتحانات شاملة لكل محاضرات المادة", file: "phyto-exams.html", badge: "11 امتحان" }
      ]
    },
    {
      id: "pharmacology",
      title: "Pharmacology 2",
      arabicTitle: "علم الأدوية 2",
      code: "PO 602",
      accent: "#0284c7",
      icon: "💊",
      items: [
        {
          name: "الامتحانات الشاملة (3 امتحانات × 50 درجة)",
          desc: "امتحان جزء د. محمد (1–5)، امتحان جزء د. نسرين (6–9)، والامتحان الشامل النهائي — 30 MCQ (15 درجة) + 15 صح وغلط (15 درجة) + مقالي (20 درجة) + PDF",
          file: "pharma-final.html",
          badge: "3 امتحانات شاملة",
          storageKey: "pharma2_final_3exams_ultimate_v1",
          storageType: "exams3"
        },
        {
          name: "امتحانات المحاضرات (9 محاضرات — 357 سؤال)",
          desc: "امتحان مستقل لكل محاضرة بالترابطات التراكمية (MCQ، صح وغلط، علّل، مقالي) + الجدول المرجعي وبنك الأخطاء والأسئلة المميزة + تصدير PDF",
          file: "pharmacology2.html",
          badge: "9 امتحانات",
          storageKey: "pharma_platform_v2_pharmacology2_full",
          storageType: "pharma9"
        },
        {
          name: "زتونة ليلة الامتحان والاستثناءات (High-Yield)",
          desc: "تجميعة شاملة للـ Drug of Choice، الأعراض المميزة (Signature S/E)، التداخلات القاتلة، السمّيات والـ Antidotes، الموانع، وفخاخ الامتحان + وضع الاختبار الذاتي",
          file: "pharma_highyield.html",
          badge: "High-Yield",
          storageKey: "pharma2_highyield_v1",
          storageType: "pharmaHY"
        },
        {
          name: "محاكي الحالات الإكلينيكية والفلاش كاردز",
          desc: "24 حالة إكلينيكية تفاعلية من المنهج بشرح فوري + 40 فلاش كارد ذكي للموبايل مع نظام مراجعة الكروت الصعبة",
          file: "pharma_clinical_cards.html",
          badge: "24 حالة • 40 كارت",
          storageKey: "pharma2_clinical_cards_v1",
          storageType: "pharmaCases"
        }
      ]
    }
    /* ============== نموذج جاهز لإضافة مادة جديدة (مثل Pharmaceutics) ==============
    ,
    {
      id: "pharmaceutics",
      title: "Pharmaceutics",
      arabicTitle: "الصيدلانيات",
      code: "PHARM",
      accent: "#7c3aed",
      icon: "⚗️",
      items: [
        { name: "امتحان المحاضرة الأولى", desc: "MCQ + True/False + مقالي", file: "pharmaceutics-1.html", badge: "جديد" }
      ]
    }
    =============================================================================== */
  ];
})(typeof self !== "undefined" ? self : window);
