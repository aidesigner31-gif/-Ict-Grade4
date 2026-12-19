import { Lesson } from '../../types/academy';

export const LESSON_10: Lesson = {
  id: 9,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety and Security Precautions' },
  num: 4,
  title: { ar: 'الجهات المسؤولة عن حل مشكلات الإنترنت', en: 'The Bodies Responsible for Solving Internet Problems' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'في كثير من الأوقات نسأل أنفسنا عمن يستطيع مساعدتنا عند مواجهة مخاطر استخدام شبكة الإنترنت. هل فكّرت قبل ذلك في هذا التساؤل؟ في هذا الدرس نتعرّف على التنمر عبر الإنترنت وأساليب الاحتيال الإلكتروني، والجهات التي تساعدنا.',
    en: 'Often we ask ourselves who can help when we face the risks of using the Internet. Have you thought about that question before? In this lesson we meet cyberbullying, electronic fraud methods, and the bodies that help us.',
  },
  objectives: [
    { ar: 'يشرح بعض المشكلات الشائعة عند استخدام شبكة الإنترنت.', en: 'Explain some common problems when using the Internet.' },
    { ar: 'يحدّد الأشخاص أو الجهات التي يمكن أن تساعدك على حل مشكلات استخدام شبكة الإنترنت.', en: 'Identify the people or bodies that can help solve Internet problems.' },
    { ar: 'يصف دور إدارة مكافحة جرائم الإنترنت.', en: 'Describe the role of the cyber crimes unit.' },
  ],
  summary: {
    ar: 'التنمر عبر شبكة الإنترنت هو أن يقوم شخص ما بنشر أو إرسال رسائل فيها كلام يسيء إليك بشكل متكرر. وكيفية التعامل معه: قم بعمل حظر (Block) للشخص الذي يتنمر عليك؛ أخبر معلمك أو أحد أفراد أسرتك لمساعدتك؛ ويمكنك التوجه إلى إدارة مكافحة جرائم الإنترنت لمساعدتك وتقديم شكوى واتخاذ الإجراءات القانونية. ومن أساليب الاحتيال الإلكتروني: التصيد الإلكتروني، وهو إرسال رسائل مزيفة تبدو كأنها من جهات موثوقة لخداعك وسرقة بياناتك مثل كلمات المرور وبيانات البطاقات؛ وانتحال الهوية، وهو قيام بعض الأشخاص بانتحال شخصية أحد المواطنين أو هيئات معروفة لإقناع الضحية بتحويل أموال أو مشاركة معلومات حساسة له؛ وسرقة الهوية، وتعني استخدام معلوماتك الشخصية في أشياء سيئة. ومن أمثلة المعلومات الشخصية: الحساب على مواقع التواصل الاجتماعي، والعنوان، والإيميل، ورقم التليفون. ولحماية بياناتك: عدم التعامل مع أشخاص مجهولين لك؛ غلق الكمبيوتر الخاص بك أو حسابك على مواقع التواصل الاجتماعي أو بريدك الإلكتروني بعد كل استخدام؛ إبلاغ أسرتك لمساعدتك فورًا عند التعرض لأي مشكلات.',
    en: 'Cyberbullying is when someone publishes or sends messages with insulting words about you repeatedly. How to deal with it: block the person bullying you; tell your teacher or a family member so they help you; and you can go to the cyber crimes unit to help you, file a complaint and take legal steps. Electronic fraud methods include phishing, which sends fake messages that look like they come from trusted bodies to deceive you and steal your data such as passwords and card details; impersonation, where people pretend to be a citizen or a well-known body to persuade the victim to transfer money or share sensitive information; and identity theft, which means using your personal information for bad things. Examples of personal information: your social media account, address, email and phone number. To protect your data: do not deal with people you do not know; close your computer, social media account or email after every use; tell your family at once so they help you when you face any problem.',
  },
  detailedSections: [
    {
      heading: { ar: 'التنمر عبر شبكة الإنترنت وكيفية التعامل معه', en: 'Cyberbullying and How to Deal With It' },
      layout: 'steps',
      items: [
        {
          title: { ar: 'ما هو التنمر عبر الإنترنت؟', en: 'What is cyberbullying?' },
          description: { ar: 'هو أن يقوم شخص ما بنشر أو إرسال رسائل فيها كلام يسيء إليك بشكل متكرر. أحيانًا نتعرض لبعض المضايقات أو التنمر الإلكتروني على شبكة الإنترنت.', en: 'It is when someone publishes or sends messages with insulting words about you repeatedly. Sometimes we face harassment or cyberbullying online.' },
        },
        { title: { ar: '1. احظر الشخص', en: '1. Block the person' }, description: { ar: 'قم بعمل حظر (Block) للشخص الذي يتنمر عليك.', en: 'Block the person who is bullying you.' } },
        { title: { ar: '2. أخبر معلمك أو أسرتك', en: '2. Tell your teacher or family' }, description: { ar: 'أخبر معلمك أو أحد أفراد أسرتك لمساعدتك.', en: 'Tell your teacher or a family member so they help you.' } },
        { title: { ar: '3. إدارة مكافحة جرائم الإنترنت', en: '3. Cyber crimes unit' }, description: { ar: 'يمكنك التوجه إلى إدارة مكافحة جرائم الإنترنت لمساعدتك وتقديم شكوى واتخاذ الإجراءات القانونية.', en: 'You can go to the cyber crimes unit to help you, file a complaint and take legal steps.' } },
      ],
    },
    {
      heading: { ar: 'بعض أساليب الاحتيال الإلكتروني', en: 'Some Electronic Fraud Methods' },
      layout: 'grid',
      items: [
        { title: { ar: 'التصيد الإلكتروني', en: 'Phishing' }, description: { ar: 'يتم إرسال رسائل مزيفة تبدو كأنها من جهات موثوقة؛ لخداعك وسرقة بياناتك، مثل: كلمات المرور، بيانات البطاقات.', en: 'Fake messages are sent that look like they come from trusted bodies, to deceive you and steal your data such as passwords and card details.' } },
        { title: { ar: 'انتحال الهوية', en: 'Impersonation' }, description: { ar: 'يقوم بعض الأشخاص بانتحال شخصية أحد المواطنين أو هيئات معروفة لإقناع الضحية بـ: تحويل أموال، مشاركة معلومات حساسة له.', en: 'People pretend to be a citizen or a well-known body to persuade the victim to transfer money or share sensitive information.' } },
        { title: { ar: 'سرقة الهوية', en: 'Identity theft' }, description: { ar: 'تعني استخدام معلوماتك الشخصية في أشياء سيئة.', en: 'It means using your personal information for bad things.' } },
      ],
    },
    {
      heading: { ar: 'أمثلة المعلومات الشخصية', en: 'Examples of Personal Information' },
      layout: 'list',
      items: [
        { title: { ar: 'الحساب على مواقع التواصل الاجتماعي', en: 'Social media account' }, description: { ar: 'من المعلومات الشخصية التي يجب حمايتها.', en: 'Personal information that must be protected.' } },
        { title: { ar: 'العنوان', en: 'Address' }, description: { ar: 'من المعلومات الشخصية.', en: 'Personal information.' } },
        { title: { ar: 'الإيميل', en: 'Email' }, description: { ar: 'من المعلومات الشخصية.', en: 'Personal information.' } },
        { title: { ar: 'رقم التليفون', en: 'Phone number' }, description: { ar: 'من المعلومات الشخصية.', en: 'Personal information.' } },
      ],
    },
    {
      heading: { ar: 'إرشادات الأمان على الإنترنت', en: 'Internet Safety Guidelines' },
      layout: 'steps',
      items: [
        { title: { ar: '1. عدم التعامل مع أشخاص مجهولين لك', en: '1. Do not deal with unknown people' }, description: { ar: 'احرص على عدم التعامل مع أشخاص مجهولين لك.', en: 'Make sure you do not deal with people you do not know.' } },
        { title: { ar: '2. الغلق بعد كل استخدام', en: '2. Close after every use' }, description: { ar: 'غلق الكمبيوتر الخاص بك أو حسابك على مواقع التواصل الاجتماعي أو بريدك الإلكتروني بعد كل استخدام؛ لحماية أجهزتك وبياناتك من المخاطر الرقمية التي قد تتعرض لها.', en: 'Close your computer, social media account or email after every use, to protect your devices and data from digital risks.' } },
        { title: { ar: '3. إبلاغ الأسرة', en: '3. Tell your family' }, description: { ar: 'إبلاغ أسرتك لمساعدتك فورًا عند التعرض لأي مشكلات حياتية متعلقة باستخدام شبكة الإنترنت أو أي مواقف حياتية أخرى.', en: 'Tell your family so they help you at once with any problem linked to Internet use or any other situation.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'التنمر عبر الإنترنت', en: 'Cyberbullying' }, def: { ar: 'أن يقوم شخص ما بنشر أو إرسال رسائل فيها كلام يسيء إليك بشكل متكرر.', en: 'Someone publishing or sending messages with insulting words about you repeatedly.' } },
    { term: { ar: 'التصيد الإلكتروني', en: 'Phishing' }, def: { ar: 'إرسال رسائل مزيفة تبدو كأنها من جهات موثوقة لخداعك وسرقة بياناتك.', en: 'Sending fake messages that look like they come from trusted bodies to steal your data.' } },
    { term: { ar: 'انتحال الهوية', en: 'Impersonation' }, def: { ar: 'انتحال شخصية مواطن أو هيئة معروفة لإقناع الضحية بتحويل أموال أو مشاركة معلومات حساسة.', en: 'Pretending to be a citizen or known body to persuade a victim to transfer money or share sensitive information.' } },
    { term: { ar: 'سرقة الهوية', en: 'Identity theft' }, def: { ar: 'استخدام معلوماتك الشخصية في أشياء سيئة.', en: 'Using your personal information for bad things.' } },
    { term: { ar: 'إدارة مكافحة جرائم الإنترنت', en: 'Cyber crimes unit' }, def: { ar: 'الجهة المسؤولة عن تلقي شكاوى جرائم الإنترنت واتخاذ الإجراءات القانونية.', en: 'The body responsible for receiving Internet crime complaints and taking legal steps.' } },
  ],
  examples: [
    { text: { ar: 'وجدت صورتك الشخصية على الإنترنت على حساب ليس لك به علاقة وباسم مختلف، فيُعتبر هذا سرقة لهويتك.', en: 'You find your photo online on an account unrelated to you under a different name; this is identity theft.' }, enriched: true },
    { text: { ar: 'تصلك رسالة من عنوان يبدو أنه من جهة موثوقة تطلب كلمة المرور، فهذا تصيد إلكتروني.', en: 'A message from an address that looks like a trusted body asks for your password; this is phishing.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'مشكلات الإنترنت وحلولها', en: 'Internet Problems and Solutions' },
    branches: [
      {
        title: { ar: 'التنمر', en: 'Bullying' },
        color: '#ef4444',
        children: [
          { label: { ar: 'حظر Block', en: 'Block' }, info: { ar: 'منع الشخص من التواصل.', en: 'Stop the person contacting you.' } },
          { label: { ar: 'إبلاغ المعلم أو الأسرة', en: 'Tell teacher or family' }, info: { ar: 'لمساعدتك.', en: 'To help you.' } },
          { label: { ar: 'مكافحة جرائم الإنترنت', en: 'Cyber crimes unit' }, info: { ar: 'شكوى وإجراءات قانونية.', en: 'Complaint and legal steps.' } },
        ],
      },
      {
        title: { ar: 'الاحتيال الإلكتروني', en: 'Electronic fraud' },
        color: '#f59e0b',
        children: [
          { label: { ar: 'التصيد الإلكتروني', en: 'Phishing' }, info: { ar: 'رسائل مزيفة تسرق بياناتك.', en: 'Fake messages stealing your data.' } },
          { label: { ar: 'انتحال الهوية', en: 'Impersonation' }, info: { ar: 'انتحال شخصية مواطن أو هيئة.', en: 'Pretending to be a person or body.' } },
          { label: { ar: 'سرقة الهوية', en: 'Identity theft' }, info: { ar: 'استخدام معلوماتك في أشياء سيئة.', en: 'Using your data for bad things.' } },
        ],
      },
      {
        title: { ar: 'حماية البيانات', en: 'Protecting data' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'لا تتعامل مع مجهولين', en: 'No unknown people' }, info: { ar: 'احرص على سلامتك.', en: 'Keep yourself safe.' } },
          { label: { ar: 'أغلق بعد الاستخدام', en: 'Close after use' }, info: { ar: 'الجهاز والحسابات.', en: 'Device and accounts.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'fraudCase',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'يُطلق على استخدام أحد الأشخاص لمعلوماتك الشخصية على مواقع التواصل الاجتماعي دون إذن ........', en: 'Someone using your personal information on social media without permission is called ........' },
      opts: [{ ar: 'تبادل خبرات', en: 'exchanging experience' }, { ar: 'تبادل متبادل', en: 'mutual exchange' }, { ar: 'سرقة الهوية', en: 'identity theft' }, { ar: 'مشاركة معلومات', en: 'information sharing' }],
      ans: 2,
      exp: { ar: 'سرقة الهوية تعني استخدام معلوماتك الشخصية في أشياء سيئة.', en: 'Identity theft means using your personal information for bad things.' },
    },
    {
      type: 'mcq',
      q: { ar: 'عندما تتعرض لأحد المخاطر على شبكة الإنترنت يمكنك التواصل مع ........', en: 'When you face a risk online you can contact ........' },
      opts: [{ ar: 'إدارة مكافحة جرائم الإنترنت', en: 'the cyber crimes unit' }, { ar: 'مقدمي الخدمات التعليمية', en: 'education providers' }, { ar: 'قارئ الشاشة', en: 'a screen reader' }, { ar: 'شركات الألعاب الرقمية', en: 'game companies' }],
      ans: 0,
      exp: { ar: 'إدارة مكافحة جرائم الإنترنت تساعدك وتتلقى الشكاوى.', en: 'The cyber crimes unit helps you and receives complaints.' },
    },
    {
      type: 'mcq',
      q: { ar: 'هو تصرّف أحد الأشخاص بطريقة سيئة تجاه شخص آخر بشكل متكرر ........', en: 'Someone behaving badly toward another person repeatedly is ........' },
      opts: [{ ar: 'العصف الذهني', en: 'brainstorming' }, { ar: 'التعاون', en: 'cooperation' }, { ar: 'التنمر', en: 'bullying' }, { ar: 'البحث', en: 'searching' }],
      ans: 2,
      exp: { ar: 'التنمر هو تكرار التصرف السيئ تجاه شخص آخر.', en: 'Bullying is repeated bad behaviour toward another person.' },
    },
    {
      type: 'mcq',
      q: { ar: 'إذا واجهت مشكلة على الإنترنت يجب عليك ........', en: 'If you face a problem online you should ........' },
      opts: [{ ar: 'تجاهلها', en: 'ignore it' }, { ar: 'نشرها', en: 'publish it' }, { ar: 'تركها', en: 'leave it' }, { ar: 'إخبار أسرتك', en: 'tell your family' }],
      ans: 3,
      exp: { ar: 'أبلغ أسرتك لمساعدتك فورًا.', en: 'Tell your family so they help you at once.' },
    },
    {
      type: 'mcq',
      q: { ar: 'عندما تتعرض للمضايقة يمكنك عمل ........ للشخص الذي يتنمر عليك.', en: 'When you are harassed you can ........ the person bullying you.' },
      opts: [{ ar: 'Block', en: 'Block' }, { ar: 'Send', en: 'Send' }, { ar: 'Share', en: 'Share' }, { ar: 'Like', en: 'Like' }],
      ans: 0,
      exp: { ar: 'قم بعمل حظر (Block) للشخص الذي يتنمر عليك.', en: 'Block the person who is bullying you.' },
    },
    {
      type: 'tf',
      q: { ar: 'التنمر هو تصرف أحد الأشخاص بطريقة سيئة تجاه شخص آخر بشكل متكرر.', en: 'Bullying is someone behaving badly toward another person repeatedly.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: هذا هو تعريف التنمر.', en: 'True: that is the definition of bullying.' },
    },
    {
      type: 'tf',
      q: { ar: 'يُستخدم التصيد الإلكتروني لسرقة البيانات، مثل كلمات المرور.', en: 'Phishing is used to steal data such as passwords.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: رسائل مزيفة لخداعك وسرقة بياناتك.', en: 'True: fake messages deceive you and steal your data.' },
    },
    {
      type: 'tf',
      q: { ar: 'يجب عليك أن تواجه جميع مشكلات الإنترنت بمفردك.', en: 'You must face all Internet problems on your own.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: أخبر معلمك أو أسرتك أو إدارة مكافحة جرائم الإنترنت.', en: 'False: tell your teacher, family or the cyber crimes unit.' },
    },
    {
      type: 'tf',
      q: { ar: 'التواصل مع أشخاص مجهولين عبر الإنترنت يُعتبر سلوكًا آمنًا.', en: 'Communicating with unknown people online is safe behaviour.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: عدم التعامل مع المجهولين من إرشادات الأمان.', en: 'False: avoiding unknown people is a safety guideline.' },
    },
    {
      type: 'tf',
      q: { ar: 'البريد الإلكتروني من المعلومات الشخصية.', en: 'Email is personal information.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: من أمثلة المعلومات الشخصية: الحساب والعنوان والإيميل ورقم التليفون.', en: 'True: personal information includes accounts, address, email and phone number.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'وجدت صورتك الشخصية على الإنترنت على حساب ليس لك به علاقة وباسم مختلف، يُعتبر هذا ........', en: 'You find your photo online on an unrelated account under a different name; this is ........' },
      opts: [{ ar: 'مشاركة مفيدة', en: 'useful sharing' }, { ar: 'حجبًا لمعلوماتك', en: 'hiding your information' }, { ar: 'فرصة لزيادة شهرتك', en: 'a chance for fame' }, { ar: 'سرقة لهويتك', en: 'identity theft' }],
      ans: 3,
      exp: { ar: 'استخدام معلوماتك الشخصية في أشياء سيئة هو سرقة الهوية.', en: 'Using your personal information for bad things is identity theft.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' },
    },
    {
      type: 'tf',
      q: { ar: 'إدارة مكافحة جرائم الإنترنت هي المسؤولة عن تلقي شكاوى التنمر.', en: 'The cyber crimes unit is responsible for receiving bullying complaints.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: يمكنك التوجه إليها لتقديم شكوى واتخاذ الإجراءات القانونية.', en: 'True: you can file a complaint there and take legal steps.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' },
    },
    {
      type: 'tf',
      q: { ar: 'الاحتيال الإلكتروني يتم بطريقة واحدة.', en: 'Electronic fraud happens in only one way.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: من أساليبه التصيد الإلكتروني وانتحال الهوية وسرقة الهوية.', en: 'False: methods include phishing, impersonation and identity theft.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' },
    },
  ],
};
