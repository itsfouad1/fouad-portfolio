import seed from "../server/seed.json";

export const pick = (language, en, ar) => (language === "ar" ? ar : en);

const projectArabic = [
  {
    type: "متجر رقمي",
    status: "مشروع منفّذ",
    detail:
      "مشروع تجارة رقمية لبطاقات الألعاب والشحن، يجمع واجهة المتجر ولوحة إدارة العمليات.",
    role: "طوّرت المتجر ومسارات الإدارة، ومنها حسابات العملاء والمنتجات والتصنيفات والطلبات وإعداد الموردين وتكامل الدفع.",
    challenge:
      "جمع المنتجات الرقمية وبيانات المورّدين وطلبات العملاء في متجر واحد قابل للإدارة.",
    solution:
      "واجهة للعملاء تتصل بخدمات الحسابات والطلبات، ولوحة إدارة للكتالوج والعمليات. يربط النظام بيانات الموردين بالمتجر ويحدّث مسار الطلب عند وصول إشعارات الدفع.",
    decisions:
      "يعمل التطبيق على Cloudflare Workers، وتُخزّن البيانات المهيكلة في D1 والملفات في R2. تدعم معرّفات الموردين والأسعار بالدولار مطابقة الكتالوج وحساب الهوامش، ويتحقق تكامل الدفع من توقيع إشعاراته الواردة.",
    result: "تنفيذ وظائف المتجر والإدارة.",
    flow: "واجهة العملاء ← خدمات Worker ← سجلات D1 وتكاملات الموردين والدفع",
  },
  {
    name: "أثر",
    type: "منصة للأعمال المحلية",
    status: "قيد التطوير",
    detail: "مساعدة المشاريع الصغيرة في غزة على بناء حضور رقمي.",
    role: "المسؤولية التقنية عن تحليل الاحتياجات والمتطلبات وتطوير المنصة بالتنسيق مع فريق أثر الشبابي.",
    challenge:
      "تحتاج المشاريع الصغيرة والمنزلية إلى وسيلة أوضح لعرض أعمالها والوصول إلى مجتمعها.",
    solution:
      "دليل أعمال بالعربية يضم صفحات ثابتة للمشاريع والبحث والتصفية والتواصل المباشر. يحدّث أصحاب المشاريع محتواهم وتراجعه الإدارة. تبدأ المبادرة بـ30 مشروعًا ويمكن توسيعها لاحقًا في غزة.",
    decisions:
      "تربط المنصة الزوار بالمشاريع وتسهّل التواصل. يدير أصحاب المشاريع محتواهم وتراجع الإدارة التعديلات. للمساعد المخطط حدّ استخدام يومي.",
    result:
      "يجري تطوير المتطلبات وتجربة المنصة للمجموعة الأولى من المبادرة، وهي 30 مشروعًا.",
    flow: "اكتشاف المشروع ← صفحة المشروع ← تواصل مباشر | تعديلات المالك ← مراجعة الإدارة",
  },
  {
    type: "سجل التطعيم",
    status: "قيد التحليل",
    detail: "مشروع تخرّج لسجل رقمي لتطعيم الأطفال.",
    role: "أعمل ضمن فريق تخرّج من أربعة طلاب على تحديد المشكلة وتحليلها وتوثيق المتطلبات.",
    challenge:
      "قد تضيع سجلات التطعيم الورقية أثناء النزوح، ما يصعّب المتابعة على العائلات.",
    solution:
      "سجل رقمي توثّق فيه المراكز الجرعات المعطاة ويحدد المختصون الموعد القادم. تستطيع الأسرة متابعة سجلات مستقلة للقراءة فقط لعدة أطفال وتلقي التذكيرات والاطلاع على المعلومات المحفوظة دون اتصال.",
    decisions:
      "يؤكد مركز التطعيم إعطاء الجرعة، ويحدد المختص الموعد. تُجدول تذكيرات للتطعيمات الأساسية، ويمكن عرض الجرعات الإضافية دون إدراجها في الجدول.",
    result:
      "العمل في مرحلة التحليل وتوثيق المتطلبات. لم تُطلق الخدمة أو تُعتمد سريريًا.",
    flow: "تسجيل المركز ← سجل التطعيم الموثّق ← عرض للعائلة وتذكيرات بالمواعيد",
  },
];

const experienceArabic = [
  {
    organization: "فريق أثر الشبابي",
    role: "مسؤول تقني",
    period: "مبادرة جارية",
    location: "غزة، فلسطين",
    description: "فهم احتياجات الأعمال المحلية وتحديد المتطلبات وتطوير المنصة.",
    responsibilities:
      "ساهمت في تقييم احتياجات المشاريع الصغيرة والمنزلية وفهم تحدياتها.\nحوّلت أهداف المبادرة واحتياجات المشاركين إلى متطلبات للمنصة.\nحددت تجربة الدليل وصفحات المشاريع وخيارات التواصل المباشر ومسار مراجعة المحتوى.\nأتولى توجيه التطوير التقني للمنصة مع تقدّم المبادرة.",
  },
  {
    role: "مطوّر واجهات خلفية",
    period: "Voyage 62 · مشروع جماعي",
    location: "تعاون عن بُعد",
    description:
      "عملت مع الفريق على منتج مشترك باستخدام Next.js وSupabase وGemini، مع التركيز على تطوير الواجهة الخلفية.",
    responsibilities:
      "عملت مطوّرًا للواجهة الخلفية ضمن فريق مشروع تعاوني.\nساهمت في بناء منتج يعتمد على Next.js وSupabase وGemini.\nشاركت في التخطيط ونسّقت العمل على الواجهة الخلفية مع زملائي.\nأكملت مشروع Voyage مع الفريق.",
  },
];

const terms = {
  "In progress": "قيد التطوير",
  "Team project": "مشروع جماعي",
  Requirements: "المتطلبات",
  "Requirements Analysis": "تحليل المتطلبات",
  "Requirements analysis": "تحليل المتطلبات",
  "Platform planning": "تخطيط المنصة",
  "Content workflows": "مسارات المحتوى",
  "Platform development": "تطوير المنصة",
  "Healthcare workflows": "مسارات الرعاية الصحية",
  "Offline requirements": "متطلبات العمل دون اتصال",
  "Community needs": "احتياجات المجتمع",
  "Team collaboration": "التعاون الجماعي",
  "API Integration": "تكامل واجهات البرمجة",
  Authentication: "المصادقة",
  "R2 Storage": "تخزين R2",
};

function translateRecord(record, language, fallback, fields) {
  if (language !== "ar") return record;
  const output = { ...record };
  for (const field of fields) {
    if (typeof record[field + "Ar"] === "string" && record[field + "Ar"].trim())
      output[field] = record[field + "Ar"];
    else if (fallback[field]) output[field] = fallback[field];
  }
  return output;
}

function matchingFields(current, original, translations) {
  return Object.fromEntries(
    Object.entries(translations || {}).filter(
      ([field]) => current[field] === original?.[field],
    ),
  );
}

export function localProject(project, language) {
  const index = seed.projects.findIndex((item) => item.name === project.name);
  const fallback = matchingFields(
    project,
    seed.projects[index],
    projectArabic[index],
  );
  if (
    project.name === "RIVO" &&
    project.detail ===
      "Game cards and top-ups, with catalog, orders and supplier integrations."
  ) {
    fallback.detail =
      "بطاقات ألعاب وشحن رقمي مع إدارة الكتالوج والطلبات وتكامل الموردين.";
  }
  if (language === "ar") fallback.stack = translateStack(project.stack);
  return translateRecord(project, language, fallback, [
    "name",
    "type",
    "detail",
    "stack",
    "status",
    "role",
    "challenge",
    "solution",
    "decisions",
    "result",
    "flow",
  ]);
}

export function localExperience(entry, language) {
  const index = seed.experiences.findIndex(
    (item) => item.organization === entry.organization,
  );
  const fallback = matchingFields(
    entry,
    seed.experiences[index],
    experienceArabic[index],
  );
  if (language === "ar") {
    fallback.period ??= terms[entry.period];
    fallback.stack = translateStack(entry.stack);
  }
  return translateRecord(entry, language, fallback, [
    "organization",
    "role",
    "period",
    "description",
    "location",
    "responsibilities",
    "stack",
  ]);
}

export function localAbout(profile, language) {
  const short =
    "I’m a Computer Systems Engineering student and backend developer from Gaza. I enjoy turning real needs into dependable digital products.";
  const fallback = {};
  if (profile.about === short)
    fallback.about =
      "أنا طالب هندسة أنظمة الحاسوب ومطوّر واجهات خلفية من غزة. أستمتع بتحويل الاحتياجات الفعلية إلى منتجات رقمية يمكن الاعتماد عليها.";
  if (profile.about === seed.profile.about)
    fallback.about =
      "أنا طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وأركّز على تطوير الواجهات الخلفية. أستمتع بفهم آلية عمل المنتج وتنظيم بياناته وربط الخدمات التي تدعمه.\n\nعملت في RIVO على متجر رقمي يشمل حسابات العملاء وإدارة الكتالوج والطلبات وتكامل الموردين. في أثر يبدأ دوري التقني بالاحتياجات المحلية والمتطلبات ويمتد إلى تطوير المنصة. ويركز مشروع تخرّجي Vaxora حاليًا على تحليل سجل رقمي لتطعيم الأطفال يراعي ظروف العائلات في غزة.\n\nأقدّر الأنظمة العملية ووضوح المسؤوليات والعمل التعاوني، وأواصل تطوير مهاراتي الهندسية من خلال المشاريع والعمل مع الفرق.";
  return translateRecord(profile, language, fallback, ["about"]).about;
}

export function localCertificate(item, language) {
  return translateRecord(item, language, {}, ["title", "issuer", "date"]);
}

function translateStack(stack) {
  return typeof stack === "string"
    ? stack
        .split("·")
        .map((value) => terms[value.trim()] ?? value.trim())
        .join(" · ")
    : "";
}

export function skillLabel(skill, language) {
  return language === "ar" ? (terms[skill] ?? skill) : skill;
}

export function projectLinks(project, language) {
  return [
    [pick(language, "Live project", "جرّب المشروع"), project.liveUrl],
    [pick(language, "Source code", "الشيفرة المصدرية"), project.sourceUrl],
    [pick(language, "Screen recording", "تسجيل الشاشة"), project.videoUrl],
  ];
}

export function projectFields(project, language) {
  return [
    [pick(language, "The challenge", "التحدّي"), project.challenge],
    [pick(language, "The approach", "النهج"), project.solution],
    [pick(language, "My contribution", "مساهمتي"), project.role],
    [
      pick(language, "Technical decisions", "القرارات التقنية"),
      project.decisions,
    ],
    [
      pick(language, "Outcome / current stage", "النتيجة والمرحلة الحالية"),
      project.result,
    ],
  ].filter(([, value]) => value);
}
