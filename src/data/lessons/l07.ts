import { Lesson } from '../../types/academy';

export const LESSON_07: Lesson = {
  id: 6,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety and Security Precautions' },
  num: 1,
  title: { ar: 'الحماية من مخاطر شبكة الإنترنت', en: 'Protection from Internet Risks' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'هل تحب التحدث مع أصدقائك؟ كيف يمكنك التحدث معهم؟ هناك العديد من الطرق للتواصل عبر شبكة الإنترنت، لكن مع هذه الطرق تأتي مخاطر يجب أن نعرفها ونحمي أنفسنا منها.',
    en: 'Do you like talking with your friends? How can you talk with them? There are many ways to communicate over the Internet, but with them come risks we must know and protect ourselves from.',
  },
  objectives: [
    { ar: 'يصف المخاطر والأضرار المرتبطة بشبكة الإنترنت.', en: 'Describe the risks and harms linked to the Internet.' },
    { ar: 'يفسّر أهمية الحفاظ على خصوصية المعلومات الشخصية.', en: 'Explain why personal information privacy matters.' },
    { ar: 'يناقش طرق المحافظة على إجراءات الأمان أثناء استخدام شبكة الإنترنت.', en: 'Discuss ways to keep safe while using the Internet.' },
  ],
  summary: {
    ar: 'للتواصل عبر شبكة الإنترنت نستخدم أجهزة الحاسب الآلي أو الهواتف أو الأجهزة اللوحية، ووسائل مختلفة مثل الرسائل الفورية والبريد الإلكتروني والمنتديات. ومن المخاطر أن بعض الأشخاص يتواصلون عبر الإنترنت لسرقة بياناتك الشخصية مثل اسمك وعنوانك واسم مدرستك؛ فلا تشارك أي بيانات شخصية إلا بعد أن تسأل معلمك أو أحد أفراد عائلتك أولًا، واستخدم خاصية الحجب (Block) لحجب الشخص عن رؤية بياناتك، وتجاهل الرسائل المزعجة (Spam) لأنها تمثل خطورة عليك. والرسائل المزعجة هي رسائل إلكترونية تصلك من عنوان بريد إلكتروني غير معروف وتحتوي على إعلان. والنقر على بعض الروابط قد يأخذك إلى مواقع غير آمنة أو غير مناسبة، فلا تضغط على أي رابط غير متأكد منه، وإذا دخلت بالخطأ إلى موقع غير مناسب فاترك الموقع فورًا وأخبر معلمك أو أحد أفراد عائلتك. وعند استخدام مواقع التواصل الاجتماعي تحقق من إعدادات الخصوصية، وتأكد أن أصدقاءك وعائلتك فقط هم من يمكنهم رؤية معلوماتك، وفكّر جيدًا قبل نشر أي شيء. وتحميل الملفات قد يجلب فيروسات تُتلف جهازك أو تُستخدم لتتبع معلوماتك، فتحقق من الموقع قبل تنزيل أي ملف وتأكد أنه موقع موثوق.',
    en: 'To communicate over the Internet we use computers, phones or tablets, and different tools such as instant messages, email and forums. The risk is that some people communicate online to steal your personal data such as your name, address and school name; so do not share any personal data before asking your teacher or a family member first, use the Block feature to stop a person seeing your data, and ignore spam messages because they are dangerous to you. Spam is email that arrives from an unknown email address and contains an advertisement. Clicking some links may take you to unsafe or unsuitable sites, so do not click a link you are not sure of, and if you land on an unsuitable site by mistake leave it at once and tell your teacher or a family member. When using social media check the privacy settings, make sure only your friends and family can see your information, and think carefully before publishing anything. Downloading files may bring viruses that damage your device or are used to track your information, so check the site before downloading any file and make sure it is trustworthy.',
  },
  detailedSections: [
    {
      heading: { ar: 'التواصل عبر شبكة الإنترنت', en: 'Communicating over the Internet' },
      layout: 'grid',
      items: [
        { title: { ar: 'الأجهزة', en: 'Devices' }, description: { ar: 'يمكنك استخدام أجهزة الحاسب الآلي أو الهواتف أو الأجهزة اللوحية.', en: 'You can use computers, phones or tablets.' } },
        { title: { ar: 'الرسائل الفورية', en: 'Instant messages' }, description: { ar: 'من وسائل التواصل المختلفة بين الأشخاص.', en: 'One of the tools people use to communicate.' } },
        { title: { ar: 'البريد الإلكتروني', en: 'Email' }, description: { ar: 'وسيلة للتواصل عبر الإنترنت.', en: 'A way of communicating over the Internet.' } },
        { title: { ar: 'المنتديات', en: 'Forums' }, description: { ar: 'وسيلة يستخدمها الأشخاص للتواصل فيما بينهم.', en: 'A tool people use to communicate with each other.' } },
      ],
    },
    {
      heading: { ar: 'المخاطر وكيف تحمي نفسك', en: 'Risks and How to Protect Yourself' },
      layout: 'steps',
      items: [
        {
          title: { ar: 'سرقة البيانات الشخصية', en: 'Stealing personal data' },
          description: { ar: 'بعض الأشخاص يتواصلون عبر الإنترنت لسرقة بياناتك الشخصية مثل اسمك وعنوانك واسم مدرستك. الحماية: لا تشارك أي بيانات شخصية إلا بعد أن تسأل معلمك أو أحد أفراد عائلتك أولًا؛ استخدم خاصية الحجب (Block) لحجب الشخص عن رؤية بياناتك؛ تجاهل الرسائل المزعجة (Spam) لأنها تمثل خطورة عليك.', en: 'Some people communicate online to steal your personal data such as your name, address and school name. Protection: do not share any personal data before asking your teacher or a family member first; use Block to stop the person seeing your data; ignore spam because it is dangerous to you.' },
        },
        {
          title: { ar: 'الضغط على الروابط', en: 'Clicking links' },
          description: { ar: 'النقر على بعض الروابط قد يأخذك إلى مواقع غير آمنة أو غير مناسبة. الحماية: لا تضغط على أي رابط غير متأكد منه؛ وإذا دخلت بالخطأ إلى موقع غير مناسب فاترك الموقع فورًا وأخبر معلمك أو أحد أفراد عائلتك لمساعدتك على الشعور بالأمان.', en: 'Clicking some links may take you to unsafe or unsuitable sites. Protection: do not click a link you are not sure of; if you land on an unsuitable site by mistake, leave it at once and tell your teacher or a family member to help you feel safe.' },
        },
        {
          title: { ar: 'مواقع التواصل الاجتماعي', en: 'Social media' },
          description: { ar: 'تحقق من إعدادات الخصوصية؛ تأكد من أن أصدقاءك وعائلتك فقط هم من يمكنهم رؤية معلوماتك؛ فكّر جيدًا قبل أن تنشر أي شيء، خاصة الصور أو مقاطع الفيديو، وتأكد من أنها مناسبة ولا تسبب إحراجًا أو ضررًا لك أو للآخرين.', en: 'Check the privacy settings; make sure only your friends and family can see your information; think carefully before publishing anything, especially photos or videos, and make sure it is suitable and harms or embarrasses nobody, including you.' },
        },
        {
          title: { ar: 'تحميل الملفات', en: 'Downloading files' },
          description: { ar: 'بعض الملفات قد تحتوي على الفيروسات التي تُتلف جهازك، أو تُستخدم لتتبع معلوماتك. الحماية: تحقق من الموقع قبل تنزيل أي ملف، وتأكد أنه موقع موثوق.', en: 'Some files may contain viruses that damage your device or are used to track your information. Protection: check the site before downloading any file and make sure it is trustworthy.' },
        },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الرسائل المزعجة (Spam)', en: 'Spam' }, def: { ar: 'رسائل إلكترونية تصلك من عنوان بريد إلكتروني غير معروف، وتحتوي على إعلان.', en: 'Email that arrives from an unknown address and contains an advertisement.' } },
    { term: { ar: 'الحجب (Block)', en: 'Block' }, def: { ar: 'خاصية تمنع شخصًا من رؤية بياناتك والتواصل معك.', en: 'A feature that stops a person seeing your data and contacting you.' } },
    { term: { ar: 'البيانات الشخصية', en: 'Personal data' }, def: { ar: 'معلومات مثل اسمك وعنوانك واسم مدرستك.', en: 'Information such as your name, address and school name.' } },
    { term: { ar: 'الفيروس', en: 'Virus' }, def: { ar: 'برنامج ضار يمكن أن يتلف جهازك أو يتتبع معلوماتك.', en: 'Harmful software that can damage your device or track your information.' } },
    { term: { ar: 'إعدادات الخصوصية', en: 'Privacy settings' }, def: { ar: 'إعدادات تحدد من يمكنه رؤية معلوماتك على مواقع التواصل الاجتماعي.', en: 'Settings that decide who can see your information on social media.' } },
  ],
  examples: [
    { text: { ar: 'وصلتك رسالة من عنوان بريد إلكتروني غير معروف تحتوي على إعلان، فتتجاهلها لأنها رسالة مزعجة (Spam).', en: 'A message arrives from an unknown email address containing an advertisement, so you ignore it as spam.' }, enriched: true },
    { text: { ar: 'دخلت بالخطأ إلى موقع غير مناسب، فتتركه فورًا وتخبر أحد أفراد عائلتك.', en: 'You land on an unsuitable site by mistake, so you leave it at once and tell a family member.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'مخاطر الإنترنت', en: 'Internet Risks' },
    branches: [
      {
        title: { ar: 'البيانات الشخصية', en: 'Personal data' },
        color: '#ef4444',
        children: [
          { label: { ar: 'الاسم والعنوان والمدرسة', en: 'Name, address, school' }, info: { ar: 'لا تشاركها إلا بعد استشارة.', en: 'Do not share without asking.' } },
          { label: { ar: 'الحجب Block', en: 'Block' }, info: { ar: 'يمنع رؤية بياناتك.', en: 'Stops others seeing your data.' } },
        ],
      },
      {
        title: { ar: 'الروابط والرسائل', en: 'Links and messages' },
        color: '#f59e0b',
        children: [
          { label: { ar: 'روابط غير آمنة', en: 'Unsafe links' }, info: { ar: 'لا تضغط على رابط غير متأكد منه.', en: 'Do not click unsure links.' } },
          { label: { ar: 'رسائل مزعجة Spam', en: 'Spam' }, info: { ar: 'تجاهلها.', en: 'Ignore them.' } },
        ],
      },
      {
        title: { ar: 'التواصل الاجتماعي والملفات', en: 'Social media and files' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'إعدادات الخصوصية', en: 'Privacy settings' }, info: { ar: 'الأصدقاء والعائلة فقط.', en: 'Friends and family only.' } },
          { label: { ar: 'الفيروسات', en: 'Viruses' }, info: { ar: 'حمّل من موقع موثوق.', en: 'Download from trustworthy sites.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'phishHunt',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'تم إرسال ملف فيديو من شخص لا تعرفه على حسابك في أحد مواقع التواصل الاجتماعي، فيجب عليك:', en: 'A video file is sent to your social media account by someone you do not know. You should:' },
      opts: [{ ar: 'أن تخبر ولي أمرك ولا تفتح الملف', en: 'Tell your guardian and not open the file' }, { ar: 'أن تخبر جميع زملائك', en: 'Tell all your classmates' }, { ar: 'إنزال الملف لمشاهدته', en: 'Download the file to watch it' }, { ar: 'أن تفتح الملف ثم تخبر ولي أمرك', en: 'Open the file then tell your guardian' }],
      ans: 0,
      exp: { ar: 'لا تفتح ملفات من أشخاص مجهولين، وأخبر ولي أمرك أو معلمك.', en: 'Do not open files from unknown people; tell your guardian or teacher.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أرسل لك أحد أصدقائك صورة غريبة أو مخيفة، فيجب عليك:', en: 'A friend sends you a strange or frightening picture. You should:' },
      opts: [{ ar: 'نسخ الصورة على جهازك', en: 'Copy it to your device' }, { ar: 'إرسال شكر للمرسل', en: 'Send thanks to the sender' }, { ar: 'إرسال الصورة لجميع أصدقائك', en: 'Send it to all your friends' }, { ar: 'تخبر ولي أمرك لمساعدتك', en: 'Tell your guardian to help you' }],
      ans: 3,
      exp: { ar: 'أخبر معلمك أو أحد أفراد عائلتك لمساعدتك على الشعور بالأمان.', en: 'Tell your teacher or a family member to help you feel safe.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يُستخدم جهاز ........ للتواصل مع الأصدقاء عبر الإنترنت.', en: 'A ........ is used to communicate with friends over the Internet.' },
      opts: [{ ar: 'التلفاز', en: 'television' }, { ar: 'الهاتف الذكي', en: 'smartphone' }, { ar: 'GPS', en: 'GPS' }, { ar: 'الطابعة', en: 'printer' }],
      ans: 1,
      exp: { ar: 'يمكن استخدام أجهزة الحاسب أو الهواتف أو الأجهزة اللوحية للتواصل.', en: 'Computers, phones or tablets can be used to communicate.' },
    },
    {
      type: 'mcq',
      q: { ar: 'إحدى وسائل التواصل عبر الإنترنت ........', en: 'One of the ways of communicating over the Internet is ........' },
      opts: [{ ar: 'الأقلام', en: 'pens' }, { ar: 'السبورة', en: 'the board' }, { ar: 'البريد الإلكتروني', en: 'email' }, { ar: 'الكتب الورقية', en: 'paper books' }],
      ans: 2,
      exp: { ar: 'من وسائل التواصل: الرسائل الفورية والبريد الإلكتروني والمنتديات.', en: 'Ways include instant messages, email and forums.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يُعتبر ........ أحد البيانات الشخصية.', en: '........ is one kind of personal data.' },
      opts: [{ ar: 'لون القلم', en: 'Pen colour' }, { ar: 'اسم المدرسة', en: 'School name' }, { ar: 'نوع اللعبة', en: 'Game type' }, { ar: 'اسم البرنامج', en: 'Program name' }],
      ans: 1,
      exp: { ar: 'البيانات الشخصية مثل الاسم والعنوان واسم المدرسة.', en: 'Personal data includes name, address and school name.' },
    },
    {
      type: 'mcq',
      q: { ar: 'نستخدم خاصية ........ لحظر الأشخاص المزعجين.', en: 'We use ........ to block annoying people.' },
      opts: [{ ar: 'التنزيل Download', en: 'Download' }, { ar: 'الحجب Block', en: 'Block' }, { ar: 'الطباعة Print', en: 'Print' }, { ar: 'الحفظ Save', en: 'Save' }],
      ans: 1,
      exp: { ar: 'خاصية الحجب (Block) تمنع الشخص من رؤية بياناتك.', en: 'Block stops the person seeing your data.' },
    },
    {
      type: 'tf',
      q: { ar: 'الرسائل المزعجة (Spam) هي رسائل إلكترونية تصلك من عنوان بريد إلكتروني غير معروف، وتحتوي على إعلان.', en: 'Spam is email arriving from an unknown address and containing an advertisement.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: هذا هو تعريف الرسائل المزعجة في الكتاب.', en: 'True: that is the textbook definition of spam.' },
    },
    {
      type: 'tf',
      q: { ar: 'يجب إتاحة بياناتك الشخصية لجميع المستخدمين لرؤيتها والاحتفاظ بها.', en: 'Your personal data should be open for all users to see and keep.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: البيانات الشخصية لا تُشارك إلا بعد استشارة معلمك أو أحد أفراد عائلتك.', en: 'False: personal data is shared only after asking your teacher or a family member.' },
    },
    {
      type: 'tf',
      q: { ar: 'كل الروابط الموجودة على الإنترنت آمنة.', en: 'All links on the Internet are safe.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: بعض الروابط قد تأخذك إلى مواقع غير آمنة أو غير مناسبة.', en: 'False: some links lead to unsafe or unsuitable sites.' },
    },
    {
      type: 'tf',
      q: { ar: 'يجب تحميل الملفات من موقع موثوق لأنه أكثر أمانًا.', en: 'Files should be downloaded from a trustworthy site because it is safer.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: تحقق من الموقع قبل تنزيل أي ملف.', en: 'True: check the site before downloading.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'tf',
      q: { ar: 'تجاهل الرسائل المزعجة يساعد على حماية بياناتك.', en: 'Ignoring spam helps protect your data.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: تجاهل الرسائل المزعجة لأنها تمثل خطورة عليك.', en: 'True: ignore spam because it is dangerous to you.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' },
    },
    {
      type: 'tf',
      q: { ar: 'من الضروري معرفة هوية الشخص الذي تُجرى معه المحادثة عبر شبكة الإنترنت.', en: 'It is important to know the identity of the person you are chatting with online.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: لا تتواصل مع أشخاص مجهولين ولا تشاركهم بياناتك.', en: 'True: do not engage with unknown people or share your data with them.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' },
    },
    {
      type: 'mcq',
      q: { ar: 'إعدادات الخصوصية تساعد على ........', en: 'Privacy settings help ........' },
      opts: [{ ar: 'حماية المعلومات', en: 'protect information' }, { ar: 'حذف الصور', en: 'delete pictures' }, { ar: 'زيادة الإعلانات', en: 'increase adverts' }, { ar: 'إبطاء الجهاز', en: 'slow the device' }],
      ans: 0,
      exp: { ar: 'تحقق من إعدادات الخصوصية لتحديد من يرى معلوماتك.', en: 'Check privacy settings to control who sees your information.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' },
    },
  ],
};
