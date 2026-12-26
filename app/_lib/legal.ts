import type { Locale } from "./i18n"

// Text supplied by Al Aidy Group (Al_Aidy_Group_Privacy_Policy_Terms_of_Use.pdf).
export type LegalSection = { title: string; paragraphs?: string[]; list?: string[]; after?: string[] }
export type LegalDocument = { title: string; updated: string; intro: string; sections: LegalSection[] }

const UPDATED = { en: "Last updated: 26 December 2026", ar: "آخر تحديث: 26 ديسمبر 2026" }

const privacy: Record<Locale, LegalDocument> = {
  en: {
    title: "Privacy Policy",
    updated: UPDATED.en,
    intro: "This Privacy Policy explains how Al Aidy Group collects, uses and protects your personal data when you use www.alaidygroup.com, contact us, or apply for our services.",
    sections: [
      {
        title: "1. Who we are",
        paragraphs: ["Services are provided by Al Aidy Group companies under their respective licences:"],
        list: [
          "Al Aidy Solution and Services FZCO (IFZA, Licence 69321)",
          "Al Aidy Development FZE (Ajman Free Zone, Licence 59208)",
          "Al Aidy Marketing Management (Dubai DET, Licence 988717)",
        ],
        after: ["Address: Office 303-275, Westburry Tower 1, Business Bay, Dubai, United Arab Emirates. Email: info@alaidygroup.com."],
      },
      {
        title: "2. Data we collect",
        list: [
          "Contact details: name, mobile number, email address and preferred contact method.",
          "Eligibility details you choose to share: nationality, employer, monthly income, existing loans or cards, and the product you are interested in.",
          "Application documents, only when you proceed: Emirates ID, passport, salary certificate, bank statements and other documents a bank requires.",
          "Website and advertising data: device and browser type, pages visited, and the ad or link that brought you to us, collected through cookies and similar tools.",
          "Communications: messages and call records with our team, including WhatsApp.",
        ],
      },
      {
        title: "3. How we use your data",
        list: [
          "To contact you about your enquiry and assess which products may suit you.",
          "To prepare and submit your application to banks or finance providers you have agreed to.",
          "To keep records of our communication and service quality.",
          "To measure and improve our website and advertising.",
          "To meet legal, regulatory and anti-fraud obligations.",
        ],
        after: [
          "We contact you only after you submit your details or message us. You can ask us to stop at any time.",
          "We may record calls for quality and record-keeping purposes, and we will inform you of this at the start of the call.",
        ],
      },
      {
        title: "4. Sharing your data",
        paragraphs: ["We share your data only as needed to provide our services:"],
        list: [
          "Banks and finance providers, when you ask us to apply on your behalf. Each bank processes your data under its own privacy policy.",
          "Service providers that host our systems, such as our CRM, WhatsApp messaging, website hosting and analytics tools.",
          "Advertising platforms such as Meta and Google, to measure campaign results.",
          "Authorities, when required by law.",
        ],
        after: [
          "We do not sell your personal data.",
          "Your data may be transferred to or stored outside the UAE with our service providers, and only in line with the safeguards set by law.",
        ],
      },
      {
        title: "5. Cookies",
        paragraphs: ["We use cookies and similar technologies, including Meta Pixel and Google Analytics, to understand how visitors use our website and to measure our ads. You can accept or refuse non-essential cookies through the cookie banner, or block them in your browser settings."],
      },
      {
        title: "6. How long we keep your data",
        paragraphs: ["We keep your data only as long as needed for the purposes above or as required by law. Enquiries and application records are kept for 5 years."],
      },
      {
        title: "7. How we protect your data",
        paragraphs: ["We store data in approved, access-controlled systems and limit access to staff who need it for their work."],
      },
      {
        title: "8. Your rights",
        paragraphs: [
          "Under the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), you may ask to access, correct or delete your data, restrict or object to its use, or withdraw your consent. Email info@alaidygroup.com and we will respond within the period the law requires.",
          "You may submit a complaint at any time via info@alaidygroup.com or +971 54 232 8018, and we will give you a reference number to follow it up.",
        ],
      },
      {
        title: "9. Changes to this policy",
        paragraphs: ["We may update this policy. The latest version and its date will always appear on this page."],
      },
      {
        title: "10. Contact us",
        paragraphs: ["Email: info@alaidygroup.com · Phone: +971 54 232 8018 · WhatsApp: +971 4 232 2774"],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية",
    updated: UPDATED.ar,
    intro: "توضح هذه السياسة كيف تجمع مجموعة العايدي بياناتك الشخصية وتستخدمها وتحميها عند استخدامك موقع www.alaidygroup.com، أو تواصلك معنا، أو تقديمك على خدماتنا.",
    sections: [
      {
        title: "1. من نحن",
        paragraphs: ["تُقدَّم الخدمات من خلال شركات مجموعة العايدي وفق تراخيصها:"],
        list: [
          "Al Aidy Solution and Services FZCO (IFZA، رخصة رقم 69321)",
          "Al Aidy Development FZE (المنطقة الحرة بعجمان، رخصة رقم 59208)",
          "Al Aidy Marketing Management (دائرة الاقتصاد والسياحة بدبي، رخصة رقم 988717)",
        ],
        after: ["العنوان: مكتب 303-275، برج ويستبري 1، الخليج التجاري، دبي، الإمارات العربية المتحدة. البريد الإلكتروني: info@alaidygroup.com."],
      },
      {
        title: "2. البيانات التي نجمعها",
        list: [
          "بيانات التواصل: الاسم ورقم الجوال والبريد الإلكتروني ووسيلة التواصل المفضلة.",
          "بيانات الأهلية التي تختار مشاركتها: الجنسية وجهة العمل والدخل الشهري والقروض أو البطاقات الحالية والمنتج المطلوب.",
          "مستندات الطلب، عند المتابعة فقط: الهوية الإماراتية وجواز السفر وشهادة الراتب وكشوف الحساب وأي مستندات يطلبها البنك.",
          "بيانات الموقع والإعلانات: نوع الجهاز والمتصفح والصفحات التي زرتها والإعلان أو الرابط الذي وصلت منه، وتُجمع عبر ملفات تعريف الارتباط والأدوات المماثلة.",
          "المراسلات: الرسائل والمكالمات مع فريقنا، بما فيها واتساب.",
        ],
      },
      {
        title: "3. كيف نستخدم بياناتك",
        list: [
          "للتواصل معك بشأن طلبك وتحديد المنتجات المناسبة لك.",
          "لإعداد طلبك وتقديمه إلى البنوك أو جهات التمويل التي توافق عليها.",
          "للاحتفاظ بسجل المراسلات ومتابعة جودة الخدمة.",
          "لقياس أداء الموقع والإعلانات وتحسينهما.",
          "للالتزام بالمتطلبات القانونية والتنظيمية ومكافحة الاحتيال.",
        ],
        after: [
          "لا نتواصل معك إلا بعد أن ترسل بياناتك أو تراسلنا، ويمكنك أن تطلب إيقاف التواصل في أي وقت.",
          "قد نسجل المكالمات لأغراض الجودة وحفظ السجلات، وسنبلغك بذلك في بداية المكالمة.",
        ],
      },
      {
        title: "4. مشاركة البيانات",
        paragraphs: ["لا نشارك بياناتك إلا بالقدر اللازم لتقديم خدماتنا:"],
        list: [
          "البنوك وجهات التمويل، عندما تطلب منا التقديم نيابة عنك. ويعالج كل بنك بياناتك وفق سياسة الخصوصية الخاصة به.",
          "مزودو الخدمات الذين يستضيفون أنظمتنا، مثل نظام إدارة العملاء ورسائل واتساب واستضافة الموقع وأدوات التحليل.",
          "منصات الإعلان مثل Meta وGoogle، لقياس نتائج الحملات.",
          "الجهات الرسمية، عندما يتطلب القانون ذلك.",
        ],
        after: [
          "نحن لا نبيع بياناتك الشخصية.",
          "قد تُنقل بياناتك أو تُخزن خارج دولة الإمارات لدى مزودي خدماتنا، ولا يتم ذلك إلا وفق الضوابط التي يقررها القانون.",
        ],
      },
      {
        title: "5. ملفات تعريف الارتباط (الكوكيز)",
        paragraphs: ["نستخدم ملفات تعريف الارتباط والتقنيات المماثلة، ومنها Meta Pixel وGoogle Analytics، لفهم طريقة استخدام الزوار للموقع وقياس إعلاناتنا. ويمكنك قبول الملفات غير الضرورية أو رفضها من شريط الموافقة، أو حظرها من إعدادات المتصفح."],
      },
      {
        title: "6. مدة الاحتفاظ بالبيانات",
        paragraphs: ["نحتفظ ببياناتك للمدة اللازمة للأغراض المذكورة أعلاه أو التي يفرضها القانون فقط. نحتفظ بالاستفسارات وسجلات الطلبات لمدة 5 سنوات."],
      },
      {
        title: "7. حماية البيانات",
        paragraphs: ["نحفظ البيانات في أنظمة معتمدة ومحمية، ويقتصر الاطلاع عليها على الموظفين الذين يحتاجونها لأداء عملهم."],
      },
      {
        title: "8. حقوقك",
        paragraphs: [
          "وفقًا لقانون حماية البيانات الشخصية الإماراتي (المرسوم بقانون اتحادي رقم 45 لسنة 2021)، يحق لك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها، أو تقييد استخدامها أو الاعتراض عليه، أو سحب موافقتك. راسلنا على info@alaidygroup.com وسنرد خلال المدة التي يحددها القانون.",
          "يمكنك تقديم شكوى في أي وقت عبر info@alaidygroup.com أو ‎+971 54 232 8018، وسنزودك برقم لمتابعتها.",
        ],
      },
      {
        title: "9. التعديلات على السياسة",
        paragraphs: ["قد نحدّث هذه السياسة، وتظهر أحدث نسخة وتاريخها دائمًا على هذه الصفحة."],
      },
      {
        title: "10. تواصل معنا",
        paragraphs: ["البريد الإلكتروني: info@alaidygroup.com · الهاتف: ‎+971 54 232 8018 · واتساب: ‎+971 4 232 2774"],
      },
    ],
  },
}

const terms: Record<Locale, LegalDocument> = {
  en: {
    title: "Terms of Use",
    updated: UPDATED.en,
    intro: "By using www.alaidygroup.com, you agree to these Terms of Use. If you do not agree, please do not use the website.",
    sections: [
      {
        title: "1. About us",
        paragraphs: ["This website is operated by Al Aidy Group. Services are provided by its companies under their respective licences: Al Aidy Solution and Services FZCO (IFZA, Licence 69321), Al Aidy Development FZE (Ajman Free Zone, Licence 59208) and Al Aidy Marketing Management (Dubai DET, Licence 988717). Advertiser Permit No. 4974958."],
      },
      {
        title: "2. Our role",
        paragraphs: ["Al Aidy Group is not a bank or lender. We help clients find and apply for banking and finance products offered by banks and finance providers in the UAE. We also provide business and digital services, including digital marketing, software development, ERP systems and accounting services."],
      },
      {
        title: "3. No guarantee of approval",
        paragraphs: ["Banking and financial products are subject to each bank’s eligibility criteria, terms and final approval. Al Aidy Group does not guarantee approval, a specific rate, amount or timeline. Any figures on this website, including calculator results, are estimates for guidance only and are not an offer."],
      },
      {
        title: "4. Information on this website",
        paragraphs: ["We aim to keep the information on this website accurate and up to date. Products, rates and bank requirements change often, so please confirm details with our team before making any decision. The website content is general information and is not financial, legal or tax advice."],
      },
      {
        title: "5. Your responsibilities",
        list: [
          "Provide accurate, complete and current information and documents.",
          "Submit only your own data, or data you are authorised to share.",
          "Do not use the website for unlawful purposes, or try to disrupt or gain unauthorised access to it.",
        ],
        after: ["Providing false or misleading information may lead us to stop our service and may have legal consequences."],
      },
      {
        title: "6. Fees",
        paragraphs: ["Some of our services carry no fee to the client, as we are paid by the bank or finance provider. Other services carry a service fee, set out in a written agreement signed with the client before we start. Business and corporate finance services always carry a service fee agreed in writing with the company. No fee is charged unless it has been agreed in advance."],
      },
      {
        title: "7. Intellectual property",
        paragraphs: ["All content on this website, including text, logos, designs and images, belongs to Al Aidy Group or its licensors. You may not copy or reuse it without our written permission."],
      },
      {
        title: "8. Third-party links",
        paragraphs: ["This website may link to other websites, such as bank websites or social media. We are not responsible for their content or privacy practices."],
      },
      {
        title: "9. Limitation of liability",
        paragraphs: ["To the extent permitted by law, Al Aidy Group is not liable for any loss arising from use of this website, reliance on its general information, or a bank’s decision on an application."],
      },
      {
        title: "10. Privacy",
        paragraphs: ["Our use of your personal data is explained in our Privacy Policy."],
      },
      {
        title: "11. Governing law",
        paragraphs: ["These Terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai. Disputes are subject to the jurisdiction of the courts of Dubai."],
      },
      {
        title: "12. Changes and contact",
        paragraphs: ["We may update these Terms at any time. The latest version and its date will always appear on this page. Questions: info@alaidygroup.com · +971 54 232 8018."],
      },
    ],
  },
  ar: {
    title: "شروط الاستخدام",
    updated: UPDATED.ar,
    intro: "باستخدامك موقع www.alaidygroup.com فإنك توافق على شروط الاستخدام هذه. إذا كنت لا توافق عليها، يُرجى عدم استخدام الموقع.",
    sections: [
      {
        title: "1. من نحن",
        paragraphs: ["يُدار هذا الموقع من قبل مجموعة العايدي، وتُقدَّم الخدمات من خلال شركاتها وفق تراخيصها: Al Aidy Solution and Services FZCO (IFZA، رخصة رقم 69321)، وAl Aidy Development FZE (المنطقة الحرة بعجمان، رخصة رقم 59208)، وAl Aidy Marketing Management (دائرة الاقتصاد والسياحة بدبي، رخصة رقم 988717). تصريح المعلن رقم 4974958."],
      },
      {
        title: "2. دورنا",
        paragraphs: ["مجموعة العايدي ليست بنكًا أو جهة إقراض. نحن نساعد العملاء في العثور على المنتجات المصرفية والتمويلية التي تقدمها البنوك وجهات التمويل في الإمارات والتقديم عليها. كما نقدم خدمات الأعمال والخدمات الرقمية، ومنها التسويق الرقمي وتطوير البرمجيات وأنظمة تخطيط الموارد (ERP) والخدمات المحاسبية."],
      },
      {
        title: "3. لا ضمان للموافقة",
        paragraphs: ["تخضع المنتجات المصرفية والتمويلية لمعايير الأهلية والشروط والموافقة النهائية لكل بنك. ولا تضمن مجموعة العايدي الموافقة أو نسبة أو مبلغًا أو مدة محددة. وأي أرقام على الموقع، بما فيها نتائج الحاسبات، تقديرية للاسترشاد فقط ولا تُعد عرضًا."],
      },
      {
        title: "4. المعلومات على الموقع",
        paragraphs: ["نحرص على أن تكون معلومات الموقع دقيقة ومحدّثة. ولأن المنتجات والنسب ومتطلبات البنوك تتغير باستمرار، يُرجى التأكد من التفاصيل مع فريقنا قبل اتخاذ أي قرار. ومحتوى الموقع معلومات عامة، وليس استشارة مالية أو قانونية أو ضريبية."],
      },
      {
        title: "5. مسؤولياتك",
        list: [
          "تقديم معلومات ومستندات صحيحة وكاملة ومحدّثة.",
          "تقديم بياناتك الشخصية فقط، أو بيانات مصرّح لك بمشاركتها.",
          "عدم استخدام الموقع لأغراض غير مشروعة، أو محاولة تعطيله أو الدخول إليه دون تصريح.",
        ],
        after: ["تقديم معلومات غير صحيحة أو مضللة قد يؤدي إلى إيقاف خدمتنا، وقد تترتب عليه مسؤولية قانونية."],
      },
      {
        title: "6. الرسوم",
        paragraphs: ["بعض خدماتنا بدون رسوم على العميل، حيث نتقاضى أتعابنا من البنك أو جهة التمويل. وبعض الخدمات الأخرى عليها رسوم خدمة تُحدَّد في اتفاقية مكتوبة يوقعها العميل قبل البدء. أما خدمات تمويل الشركات والأعمال فعليها دائمًا رسوم خدمة يُتفق عليها كتابةً مع الشركة. ولا تُطبق أي رسوم لم يُتفق عليها مسبقًا."],
      },
      {
        title: "7. الملكية الفكرية",
        paragraphs: ["جميع محتويات الموقع، بما فيها النصوص والشعارات والتصاميم والصور، مملوكة لمجموعة العايدي أو للجهات المرخِّصة لها. ولا يجوز نسخها أو إعادة استخدامها دون إذن كتابي منا."],
      },
      {
        title: "8. روابط الجهات الأخرى",
        paragraphs: ["قد يحتوي الموقع على روابط لمواقع أخرى، مثل مواقع البنوك أو وسائل التواصل الاجتماعي. ونحن غير مسؤولين عن محتواها أو سياسات الخصوصية الخاصة بها."],
      },
      {
        title: "9. حدود المسؤولية",
        paragraphs: ["في الحدود التي يسمح بها القانون، لا تتحمل مجموعة العايدي المسؤولية عن أي خسارة ناتجة عن استخدام الموقع، أو الاعتماد على معلوماته العامة، أو قرار أي بنك بشأن طلب ما."],
      },
      {
        title: "10. الخصوصية",
        paragraphs: ["توضح سياسة الخصوصية الخاصة بنا كيفية استخدامنا لبياناتك الشخصية."],
      },
      {
        title: "11. القانون الحاكم",
        paragraphs: ["تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة كما تُطبق في إمارة دبي، وتختص محاكم دبي بالنظر في أي نزاع."],
      },
      {
        title: "12. التعديلات والتواصل",
        paragraphs: ["قد نحدّث هذه الشروط في أي وقت، وتظهر أحدث نسخة وتاريخها دائمًا على هذه الصفحة. للاستفسارات: info@alaidygroup.com · ‎+971 54 232 8018"],
      },
    ],
  },
}

export function getLegalDocument(kind: "privacy" | "terms", locale: Locale): LegalDocument {
  return (kind === "privacy" ? privacy : terms)[locale]
}
