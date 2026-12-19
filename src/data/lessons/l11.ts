import { Lesson } from '../../types/academy';

export const LESSON_11: Lesson = {
  id: 10,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety and Security Precautions' },
  num: 5,
  title: { ar: 'الأمان الرقمي', en: 'Digital Security' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'كيف تحافظ على أجهزتك ومعلوماتك آمنة؟ عند استخدام حساباتك على شبكة الإنترنت أو لأجهزتك (الكمبيوتر الشخصي - الهاتف المحمول) يجب عليك إنشاء كلمات مرور قوية يصعب تخمينها واستخدام برامج مضادة للفيروسات؛ لحماية أجهزتك من القرصنة أو الاختراق.',
    en: 'How do you keep your devices and information safe? When using your accounts online or your devices (personal computer, mobile phone) you must create strong passwords that are hard to guess and use antivirus programs, to protect your devices from hacking.',
  },
  objectives: [
    { ar: 'يصف أهمية الأمان الرقمي.', en: 'Describe the importance of digital security.' },
    { ar: 'يشرح أهمية برامج مكافحة الفيروسات.', en: 'Explain the importance of antivirus programs.' },
    { ar: 'يشرح طرق حماية الأجهزة من المخاطر المحتملة على شبكة الإنترنت.', en: 'Explain ways to protect devices from possible Internet risks.' },
  ],
  summary: {
    ar: 'القرصنة (الاختراق) هي تمكُّن أحد الأشخاص من الدخول على جهاز الكمبيوتر من خلال شبكة الإنترنت، وللحماية منها ننشئ كلمات مرور قوية يصعب تخمينها. وخصائص كلمات المرور القوية: تتكوّن من 8 أحرف على الأقل؛ تحتوي على حروف وأرقام ورموز خاصة؛ لا تتضمن معلومات شخصية مثل الاسم أو تاريخ الميلاد أو العنوان؛ لا تستخدم نفس كلمة المرور لجميع حساباتك؛ الاستعانة ببرنامج لإدارة كلمات المرور، وهو برنامج يساعد على إنشاء كلمات المرور وحفظها بشكل آمن. ومن أمثلة كلمات المرور: 123456 ضعيفة، وabc123 متوسطة، وMo5&re2i و9045#@Ta وAbg65@iu قوية. وتُستخدم برامج مكافحة (المضادة) الفيروسات في: الكشف عن الفيروسات والبرامج الضارة؛ إصلاح الملفات التي أتلفتها الفيروسات. وفيروسات الكمبيوتر عبارة عن برامج ضارة تدخل الجهاز، وتسبب المشكلات فيه أو في الملفات. ومن نصائح حماية الأجهزة والحسابات: استخدام كلمات مرور قوية ومختلفة لكل حساب وجهاز؛ استخدام البرامج التي تقدم نصائح تساعد على إنشاء كلمات مرور آمنة؛ تثبيت برنامج مكافحة الفيروسات على كل الأجهزة.',
    en: 'Hacking is when someone manages to enter a computer through the Internet, and to protect against it we create strong passwords that are hard to guess. Strong passwords: are at least 8 characters; contain letters, numbers and special symbols; do not include personal information such as name, birth date or address; are not the same for all your accounts; and you can use a password manager, a program that helps create and store passwords safely. Examples: 123456 is weak, abc123 is medium, and Mo5&re2i, 9045#@Ta and Abg65@iu are strong. Antivirus programs are used to: detect viruses and harmful programs; repair files damaged by viruses. Computer viruses are harmful programs that enter the device and cause problems in it or in files. Tips to protect devices and accounts: use strong and different passwords for every account and device; use programs that offer advice on creating safe passwords; install an antivirus program on all devices.',
  },
  detailedSections: [
    {
      heading: { ar: 'خصائص كلمات المرور القوية', en: 'Features of Strong Passwords' },
      layout: 'steps',
      items: [
        { title: { ar: '1. 8 أحرف على الأقل', en: '1. At least 8 characters' }, description: { ar: 'تتكوّن من 8 أحرف على الأقل.', en: 'It is made of at least 8 characters.' } },
        { title: { ar: '2. حروف وأرقام ورموز', en: '2. Letters, numbers and symbols' }, description: { ar: 'تحتوي على حروف وأرقام ورموز خاصة.', en: 'It contains letters, numbers and special symbols.' } },
        { title: { ar: '3. لا معلومات شخصية', en: '3. No personal information' }, description: { ar: 'لا تتضمن معلومات شخصية، مثل: الاسم أو تاريخ الميلاد أو العنوان.', en: 'It does not include personal information such as name, birth date or address.' } },
        { title: { ar: '4. كلمة مختلفة لكل حساب', en: '4. A different password per account' }, description: { ar: 'لا تستخدم نفس كلمة المرور لجميع حساباتك.', en: 'Do not use the same password for all your accounts.' } },
        { title: { ar: '5. برنامج إدارة كلمات المرور', en: '5. A password manager' }, description: { ar: 'الاستعانة ببرنامج لإدارة كلمات المرور، وهو برنامج يساعد على إنشاء كلمات المرور وحفظها بشكل آمن.', en: 'Use a password manager, a program that helps create and store passwords safely.' } },
      ],
    },
    {
      heading: { ar: 'البرامج المضادة للفيروسات', en: 'Antivirus Programs' },
      layout: 'list',
      items: [
        { title: { ar: 'الكشف عن الفيروسات', en: 'Detecting viruses' }, description: { ar: 'الكشف عن الفيروسات والبرامج الضارة.', en: 'Detecting viruses and harmful programs.' } },
        { title: { ar: 'إصلاح الملفات', en: 'Repairing files' }, description: { ar: 'إصلاح الملفات التي أتلفتها الفيروسات.', en: 'Repairing files damaged by viruses.' } },
        { title: { ar: 'ما هو الفيروس؟', en: 'What is a virus?' }, description: { ar: 'فيروسات الكمبيوتر عبارة عن برامج ضارة تدخل الجهاز، وتسبب المشكلات فيه أو في الملفات.', en: 'Computer viruses are harmful programs that enter the device and cause problems in it or in its files.' } },
      ],
    },
    {
      heading: { ar: 'نصائح لحماية أجهزتك وحساباتك', en: 'Tips to Protect Your Devices and Accounts' },
      layout: 'grid',
      items: [
        { title: { ar: 'كلمات مرور قوية ومختلفة', en: 'Strong, different passwords' }, description: { ar: 'استخدام كلمات مرور قوية ومختلفة لكل حساب وجهاز.', en: 'Use strong, different passwords for every account and device.' } },
        { title: { ar: 'برامج النصائح', en: 'Advice programs' }, description: { ar: 'استخدام البرامج التي تقدم نصائح تساعد على إنشاء كلمات مرور آمنة.', en: 'Use programs that offer advice on creating safe passwords.' } },
        { title: { ar: 'مكافحة الفيروسات على كل الأجهزة', en: 'Antivirus on all devices' }, description: { ar: 'تثبيت برنامج مكافحة الفيروسات على كل الأجهزة.', en: 'Install an antivirus program on all devices.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'القرصنة (الاختراق)', en: 'Hacking' }, def: { ar: 'تمكُّن أحد الأشخاص من الدخول على جهاز الكمبيوتر من خلال شبكة الإنترنت.', en: 'Someone managing to enter a computer through the Internet.' } },
    { term: { ar: 'برنامج إدارة كلمات المرور', en: 'Password manager' }, def: { ar: 'برنامج يساعد على إنشاء كلمات المرور وحفظها بشكل آمن.', en: 'A program that helps create and store passwords safely.' } },
    { term: { ar: 'الفيروس', en: 'Virus' }, def: { ar: 'برنامج ضار يدخل الجهاز ويسبب المشكلات فيه أو في الملفات.', en: 'Harmful software that enters a device and causes problems in it or its files.' } },
    { term: { ar: 'برنامج مكافحة الفيروسات', en: 'Antivirus program' }, def: { ar: 'برنامج يكشف الفيروسات والبرامج الضارة ويصلح الملفات التي أتلفتها.', en: 'A program that detects viruses and harmful software and repairs damaged files.' } },
    { term: { ar: 'الأمان الرقمي', en: 'Digital security' }, def: { ar: 'حماية حساباتك وأجهزتك بكلمات مرور قوية وبرامج مضادة للفيروسات.', en: 'Protecting your accounts and devices with strong passwords and antivirus programs.' } },
  ],
  examples: [
    { text: { ar: '123456 كلمة مرور ضعيفة، وabc123 متوسطة، وMo5&re2i قوية.', en: '123456 is a weak password, abc123 is medium, and Mo5&re2i is strong.' }, enriched: true },
    { text: { ar: 'تثبيت برنامج مكافحة الفيروسات على الهاتف المحمول والكمبيوتر الشخصي معًا.', en: 'Installing antivirus on both the mobile phone and the personal computer.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'الأمان الرقمي', en: 'Digital Security' },
    branches: [
      {
        title: { ar: 'كلمات المرور', en: 'Passwords' },
        color: '#a855f7',
        children: [
          { label: { ar: '8 أحرف أو أكثر', en: '8+ characters' }, info: { ar: 'حروف وأرقام ورموز.', en: 'Letters, numbers, symbols.' } },
          { label: { ar: 'لا معلومات شخصية', en: 'No personal data' }, info: { ar: 'الاسم أو الميلاد أو العنوان.', en: 'Name, birth date, address.' } },
          { label: { ar: 'برنامج إدارة', en: 'Password manager' }, info: { ar: 'إنشاء وحفظ آمن.', en: 'Create and store safely.' } },
        ],
      },
      {
        title: { ar: 'الفيروسات', en: 'Viruses' },
        color: '#ef4444',
        children: [
          { label: { ar: 'برامج ضارة', en: 'Harmful programs' }, info: { ar: 'تسبب مشكلات في الجهاز والملفات.', en: 'Cause problems in the device and files.' } },
          { label: { ar: 'مكافحة الفيروسات', en: 'Antivirus' }, info: { ar: 'كشف وإصلاح.', en: 'Detect and repair.' } },
        ],
      },
      {
        title: { ar: 'القرصنة', en: 'Hacking' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'الدخول عبر الإنترنت', en: 'Entry via Internet' }, info: { ar: 'الحماية بكلمة مرور قوية.', en: 'Protect with a strong password.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'passwordLab',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'يمكنك حماية حساباتك الشخصية على شبكة الإنترنت عن طريق إنشاء ........', en: 'You can protect your online accounts by creating ........' },
      opts: [{ ar: 'بياناتك الشخصية', en: 'your personal data' }, { ar: 'عنوانك', en: 'your address' }, { ar: 'تاريخ ميلادك', en: 'your birth date' }, { ar: 'كلمة مرور قوية', en: 'a strong password' }],
      ans: 3,
      exp: { ar: 'كلمة المرور القوية تحمي حساباتك من الاختراق.', en: 'A strong password protects your accounts from hacking.' },
    },
    {
      type: 'mcq',
      q: { ar: 'هي تمكُّن أحد الأشخاص من الدخول على جهاز الكمبيوتر من خلال شبكة الإنترنت ........', en: 'Someone managing to enter a computer through the Internet is ........' },
      opts: [{ ar: 'الفضول', en: 'curiosity' }, { ar: 'المشاركة', en: 'sharing' }, { ar: 'التنمر', en: 'bullying' }, { ar: 'القرصنة', en: 'hacking' }],
      ans: 3,
      exp: { ar: 'القرصنة (الاختراق) هي الدخول على الجهاز عبر شبكة الإنترنت.', en: 'Hacking is entering a device through the Internet.' },
    },
    {
      type: 'mcq',
      q: { ar: 'اختيار كلمة مرور سهلة قد يعرّضك إلى ........', en: 'Choosing an easy password may expose you to ........' },
      opts: [{ ar: 'النسيان', en: 'forgetting' }, { ar: 'التلف', en: 'damage' }, { ar: 'الضياع', en: 'loss' }, { ar: 'القرصنة', en: 'hacking' }],
      ans: 3,
      exp: { ar: 'كلمة المرور السهلة يسهل تخمينها فتُعرّضك للقرصنة.', en: 'An easy password is easy to guess, exposing you to hacking.' },
    },
    {
      type: 'mcq',
      q: { ar: 'لإنشاء كلمة مرور قوية يجب أن تتكون على الأقل من ........ حروف.', en: 'A strong password must have at least ........ characters.' },
      opts: [{ ar: '3', en: '3' }, { ar: '5', en: '5' }, { ar: '7', en: '7' }, { ar: '8', en: '8' }],
      ans: 3,
      exp: { ar: 'تتكوّن من 8 أحرف على الأقل.', en: 'At least 8 characters.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يجب ألا تُستخدم ........ في كلمة المرور القوية.', en: '........ must not be used in a strong password.' },
      opts: [{ ar: 'الأرقام والرموز', en: 'numbers and symbols' }, { ar: 'البيانات الشخصية', en: 'personal information' }, { ar: 'الحروف والرموز', en: 'letters and symbols' }, { ar: 'الرموز الخاصة', en: 'special symbols' }],
      ans: 1,
      exp: { ar: 'لا تتضمن كلمة المرور القوية معلومات شخصية مثل الاسم أو تاريخ الميلاد.', en: 'A strong password does not include personal information such as name or birth date.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أفضل طريقة لحفظ كلمات المرور بأمان هي استخدام ........', en: 'The best way to store passwords safely is to use ........' },
      opts: [{ ar: 'الورقة والقلم', en: 'paper and pen' }, { ar: 'برامج إدارة كلمات المرور', en: 'password managers' }, { ar: 'البرامج المكتبية', en: 'office programs' }, { ar: 'برامج مكافحة الفيروسات', en: 'antivirus programs' }],
      ans: 1,
      exp: { ar: 'برنامج إدارة كلمات المرور يساعد على إنشائها وحفظها بشكل آمن.', en: 'A password manager helps create and store passwords safely.' },
    },
    {
      type: 'mcq',
      q: { ar: 'إحدى فوائد برنامج مكافحة الفيروسات ........', en: 'One benefit of an antivirus program is ........' },
      opts: [{ ar: 'إبطاء الجهاز', en: 'slowing the device' }, { ar: 'إصلاح الملفات التالفة', en: 'repairing damaged files' }, { ar: 'حفظ كلمة المرور', en: 'saving the password' }, { ar: 'حذف البرامج', en: 'deleting programs' }],
      ans: 1,
      exp: { ar: 'يصلح الملفات التي أتلفتها الفيروسات.', en: 'It repairs files damaged by viruses.' },
    },
    {
      type: 'tf',
      q: { ar: 'تُعتبر كلمة المرور abc123 من كلمات المرور القوية التي يمكن استخدامها لحساباتك.', en: 'The password abc123 is strong enough for your accounts.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: abc123 متوسطة، والكلمات القوية مثل Abg65@iu.', en: 'False: abc123 is medium; strong ones look like Abg65@iu.' },
    },
    {
      type: 'tf',
      q: { ar: 'تُعتبر الفيروسات من البرمجيات المفيدة لجهاز الكمبيوتر.', en: 'Viruses are useful software for the computer.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: الفيروسات برامج ضارة تسبب المشكلات في الجهاز والملفات.', en: 'False: viruses are harmful programs causing problems.' },
    },
    {
      type: 'tf',
      q: { ar: 'يجب استخدام كلمات مرور قوية ومختلفة لكل حساب وجهاز.', en: 'Strong and different passwords should be used for every account and device.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: من نصائح حماية الأجهزة والحسابات.', en: 'True: it is one of the protection tips.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'tf',
      q: { ar: 'يمكن إرسال الفيروسات عبر الرسائل الإلكترونية إلى جهازك.', en: 'Viruses can be sent to your device through email messages.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: من أشكال وصول الفيروسات إلى جهازك.', en: 'True: it is one way viruses reach your device.' },
      frequency: 2,
      source: { ar: 'تقييمات الكتاب — الدرس الخامس', en: 'Textbook assessments — Lesson 5' },
    },
    {
      type: 'tf',
      q: { ar: 'كلمات المرور السهلة تمنع عملية القرصنة أو الاختراق.', en: 'Easy passwords prevent hacking.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: السهلة يسهل تخمينها، والقرصنة تحتاج كلمات قوية للحماية.', en: 'False: easy passwords are easy to guess; strong ones protect.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' },
    },
    {
      type: 'mcq',
      q: { ar: 'برنامج مكافحة الفيروسات يساعد على ........', en: 'An antivirus program helps to ........' },
      opts: [{ ar: 'إرسال الفيروسات', en: 'send viruses' }, { ar: 'تغيير كلمة المرور', en: 'change the password' }, { ar: 'حذف الملفات', en: 'delete files' }, { ar: 'حماية الجهاز', en: 'protect the device' }],
      ans: 3,
      exp: { ar: 'يكشف الفيروسات والبرامج الضارة ويحمي الجهاز.', en: 'It detects viruses and harmful software and protects the device.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' },
    },
  ],
};
