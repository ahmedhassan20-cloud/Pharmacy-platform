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
     4. غيّر رقم الإصدار في السطر التالي (مثلاً من "v1.0" إلى "v1.1") ليتحدث التطبيق أوفلاين عند زملائك تلقائياً.
   ============================================================================ */

(function (global) {
  global.PHARMACY_APP_VERSION = "v1.0";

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
      code: "PHARMA 2",
      accent: "#0284c7",
      icon: "💊",
      items: [
        // لإضافة منصات الفارما بعد رفع ملفاتها، احذف علامتي // من أول السطر:
        // { name: "امتحانات الفارماكولوجي والحالات الإكلينيكية", desc: "أسئلة استنتاج وحالات عملية شاملة", file: "pharma-exams.html", badge: "كويزات" }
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
