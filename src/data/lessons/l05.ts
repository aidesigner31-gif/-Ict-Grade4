import { Lesson } from '../../types/academy';

export const LESSON_05: Lesson = {
  id: 4,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 5,
  title: { ar: 'المشكلات التكنولوجية الشائعة وحلولها', en: 'Common Technology Problems and Their Solutions' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'أثناء استخدامنا للأجهزة الإلكترونية قد نواجه بعض الأعطال المؤقتة أو المشكلات التي تمنعنا من تشغيل الجهاز أو استخدامه في الكتابة. في هذا الدرس نتعرّف على أشهر هذه المشكلات وكيفية التعامل معها بطريقة صحيحة.',
    en: 'While using electronic devices we may meet temporary faults or problems that stop us turning the device on or typing. In this lesson we meet the most common of these problems and how to handle them correctly.',
  },
  objectives: [
    { ar: 'يحدّد بعض المشكلات التكنولوجية التي يمكن أن يواجهها عند استخدام الأجهزة.', en: 'Identify some technology problems that can come up when using devices.' },
    { ar: 'يناقش المشكلات التي قد يواجهها الآخرون أثناء استخدامهم الوسائل التكنولوجية.', en: 'Discuss problems others may face while using technology.' },
    { ar: 'يقترح بعض الحلول لمعالجة مشكلات أجهزة تكنولوجيا المعلومات والاتصالات.', en: 'Suggest solutions for ICT device problems.' },
  ],
  summary: {
    ar: 'من المشكلات الشائعة على نظام التشغيل Windows وحلولها: التطبيق لا يفتح، والحل إعادة تشغيل الجهاز ثم التأكد من تحديث البرنامج لآخر إصدار، وإن استمرت المشكلة إلغاء تثبيت التطبيق وإعادة تثبيته. مؤشر الفأرة لا يعمل أو لوحة المفاتيح لا تكتب، والحل التأكد من توصيل الكابل في المكان الصحيح باللوحة الأم ويُفضّل إعادة تشغيل الجهاز، وإن لم تُحل المشكلة فقد تحتاج إلى استبدال الفأرة أو لوحة المفاتيح. لا يمكنك العثور على ملف، والحل التحقق من مجلد التنزيلات Downloads، والبحث عن ملفات Word في مجلد المستندات Documents، وعن الصور في مجلد الصور Pictures، واستخدام مربع البحث بجانب زر البدء. الشاشة تجمّدت، والحل الضغط مع الاستمرار على الأزرار Ctrl + Alt + Del معًا، وإن لم ينجح ذلك إيقاف تشغيل الجهاز وإعادة تشغيله. وإذا لم تستطع حل أي مشكلة اطلب المساعدة من معلمك أو أحد أفراد عائلتك.',
    en: 'Common Windows problems and solutions: an app will not open - restart the device, check the program is updated to the latest version, and if the problem continues uninstall and reinstall it. The mouse pointer does not work or the keyboard will not type - make sure the cable is connected in the right place on the motherboard and preferably restart, and if it is still unsolved the mouse or keyboard may need replacing. You cannot find a file - check the Downloads folder, look for Word files in Documents, for pictures in Pictures, and use the search box next to the Start button. The screen freezes - press and hold Ctrl + Alt + Del together, and if that fails shut down and restart the device. If you cannot solve a problem, ask your teacher or a family member for help.',
  },
  detailedSections: [
    {
      heading: { ar: 'المشكلات وحلولها الممكنة', en: 'The Problems and Their Possible Solutions' },
      layout: 'steps',
      items: [
        {
          title: { ar: 'المشكلة 1: التطبيق لا يفتح', en: 'Problem 1: The app will not open' },
          description: { ar: 'الحلول: أعد تشغيل جهازك وحاول مرة أخرى؛ إذا لم يفتح التطبيق تحقق من أن برنامجك محدّث لآخر إصدار؛ وإذا استمرت المشكلة قم بإلغاء تثبيت التطبيق وإعادة تثبيته.', en: 'Solutions: restart your device and try again; if the app still will not open, check that your program is updated to the latest version; if the problem continues, uninstall the app and reinstall it.' },
        },
        {
          title: { ar: 'المشكلة 2: مؤشر الفأرة لا يعمل أو لوحة المفاتيح لا تكتب', en: 'Problem 2: The mouse pointer or keyboard does not work' },
          description: { ar: 'الحلول: تأكد من توصيل كابل الفأرة أو لوحة المفاتيح في المكان الصحيح باللوحة الأم، ويُفضّل إعادة تشغيل الجهاز بعد ذلك؛ وإذا لم تُحل المشكلة قد يكون هناك خلل في الفأرة أو لوحة المفاتيح وتحتاج إلى استبدالها.', en: 'Solutions: make sure the mouse or keyboard cable is connected in the right place on the motherboard, then preferably restart the device; if unsolved, the mouse or keyboard may be faulty and need replacing.' },
        },
        {
          title: { ar: 'المشكلة 3: لا يمكنك العثور على ملف ما', en: 'Problem 3: You cannot find a file' },
          description: { ar: 'الحلول: تحقق من مجلد التنزيلات (Downloads)؛ إذا كنت تبحث عن ملف Word ابحث في مجلد المستندات (Documents)؛ وإذا كنت تبحث عن صورة ابحث في مجلد الصور (Pictures)؛ وحاول استخدام مربع البحث بجانب زر البدء (Start).', en: 'Solutions: check the Downloads folder; if you are looking for a Word file search the Documents folder; if you are looking for a picture search the Pictures folder; and try the search box next to the Start button.' },
        },
        {
          title: { ar: 'المشكلة 4: الشاشة تجمّدت', en: 'Problem 4: The screen freezes' },
          description: { ar: 'الحلول: اضغط مع الاستمرار على الأزرار Ctrl + Alt + Del معًا؛ وإذا لم ينجح الحل السابق حاول إيقاف تشغيل الجهاز وإعادة تشغيله.', en: 'Solutions: press and hold Ctrl + Alt + Del together; if that does not work, shut down the device and restart it.' },
        },
      ],
    },
    {
      heading: { ar: 'متى تطلب المساعدة؟', en: 'When to Ask for Help' },
      layout: 'list',
      items: [
        {
          title: { ar: 'اطلب المساعدة', en: 'Ask for help' },
          description: { ar: 'إذا لم تستطع حل أي مشكلة اطلب المساعدة من معلمك أو من أحد أفراد عائلتك.', en: 'If you cannot solve a problem, ask your teacher or a member of your family for help.' },
        },
      ],
    },
  ],
  terms: [
    { term: { ar: 'مجلد التنزيلات (Downloads)', en: 'Downloads folder' }, def: { ar: 'المجلد الذي تصل إليه الملفات التي يتم تنزيلها من الإنترنت.', en: 'The folder where files downloaded from the Internet arrive.' } },
    { term: { ar: 'مجلد المستندات (Documents)', en: 'Documents folder' }, def: { ar: 'المجلد الذي توجد فيه ملفات Word غالبًا.', en: 'The folder where Word files are usually found.' } },
    { term: { ar: 'مجلد الصور (Pictures)', en: 'Pictures folder' }, def: { ar: 'المجلد الذي توجد فيه الصور عادة.', en: 'The folder where pictures are usually stored.' } },
    { term: { ar: 'اللوحة الأم', en: 'Motherboard' }, def: { ar: 'اللوحة التي تُوصّل بها كابلات الفأرة ولوحة المفاتيح.', en: 'The board where mouse and keyboard cables are connected.' } },
    { term: { ar: 'تحديث البرنامج', en: 'Program update' }, def: { ar: 'تحويل البرنامج إلى آخر إصدار له، ومن حلول مشكلة عدم فتح التطبيقات.', en: 'Moving a program to its latest version; one solution when an app will not open.' } },
  ],
  examples: [
    { text: { ar: 'توقفت الشاشة عن عرض المعلومات، فتضغط مع الاستمرار على Ctrl + Alt + Del معًا.', en: 'The screen stops showing information, so you press and hold Ctrl + Alt + Del together.' }, enriched: true },
    { text: { ar: 'لم تجد ملف الواجب، فتبحث عنه في مجلد المستندات (Documents).', en: 'You cannot find your homework file, so you search the Documents folder.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'المشكلات التكنولوجية الشائعة', en: 'Common Technology Problems' },
    branches: [
      {
        title: { ar: 'مشكلات البرامج', en: 'Software problems' },
        color: '#f59e0b',
        children: [
          { label: { ar: 'التطبيق لا يفتح', en: 'App will not open' }, info: { ar: 'إعادة التشغيل، التحديث، إعادة التثبيت.', en: 'Restart, update, reinstall.' } },
        ],
      },
      {
        title: { ar: 'مشكلات الأجهزة', en: 'Hardware problems' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'الفأرة ولوحة المفاتيح', en: 'Mouse and keyboard' }, info: { ar: 'تأكد من الكابل في اللوحة الأم، ثم الاستبدال.', en: 'Check the cable on the motherboard, then replace.' } },
          { label: { ar: 'تجمّد الشاشة', en: 'Frozen screen' }, info: { ar: 'Ctrl + Alt + Del ثم إعادة التشغيل.', en: 'Ctrl + Alt + Del, then restart.' } },
        ],
      },
      {
        title: { ar: 'مشكلات الملفات', en: 'File problems' },
        color: '#22c55e',
        children: [
          { label: { ar: 'ملف مفقود', en: 'Missing file' }, info: { ar: 'Downloads، Documents، Pictures، مربع البحث.', en: 'Downloads, Documents, Pictures, search box.' } },
        ],
      },
    ],
  },
  modelType: 'security',
  activityType: 'searchLab',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'يمكنك حل مشكلة توقف الشاشة عن عرض المعلومات بالضغط على مفاتيح ........ معًا.', en: 'You can solve a frozen screen by pressing ........ together.' },
      opts: [{ ar: 'Alt + Ctrl + Del', en: 'Alt + Ctrl + Del' }, { ar: 'Alt + F8', en: 'Alt + F8' }, { ar: 'Alt + Shift', en: 'Alt + Shift' }, { ar: 'Del + F10', en: 'Del + F10' }],
      ans: 0,
      exp: { ar: 'الضغط مع الاستمرار على Ctrl + Alt + Del معًا من حلول تجمّد الشاشة.', en: 'Pressing Ctrl + Alt + Del together is the fix for a frozen screen.' },
    },
    {
      type: 'mcq',
      q: { ar: 'من الحلول المقترحة لحل مشكلة عدم التمكّن من الكتابة باستخدام لوحة المفاتيح:', en: 'One suggested fix for not being able to type with the keyboard is:' },
      opts: [{ ar: 'توصيل سماعات الأذن', en: 'Connecting headphones' }, { ar: 'تغيير فأرة التحكم', en: 'Changing the mouse' }, { ar: 'التأكد من توصيل لوحة المفاتيح', en: 'Checking the keyboard connection' }, { ar: 'التأكد من توصيل الطابعة', en: 'Checking the printer' }],
      ans: 2,
      exp: { ar: 'التأكد من توصيل كابل لوحة المفاتيح في المكان الصحيح باللوحة الأم.', en: 'Check the keyboard cable is connected correctly on the motherboard.' },
    },
    {
      type: 'mcq',
      q: { ar: 'في حالة استمرار العطل في البرامج فإنه يمكنك:', en: 'If a software fault continues, you can:' },
      opts: [{ ar: 'ترك الجهاز مفتوحًا طوال اليوم', en: 'Leave the device on all day' }, { ar: 'طلب المساعدة من أحد أفراد أسرتك', en: 'Ask a family member for help' }, { ar: 'استبدال لوحة المفاتيح', en: 'Replace the keyboard' }, { ar: 'استبدال الفأرة', en: 'Replace the mouse' }],
      ans: 1,
      exp: { ar: 'إذا لم تستطع حل المشكلة اطلب المساعدة من معلمك أو أحد أفراد عائلتك.', en: 'If you cannot solve it, ask your teacher or a family member for help.' },
    },
    {
      type: 'mcq',
      q: { ar: 'إذا لم يفتح تطبيق ما، يُفضل:', en: 'If an app will not open, it is best to:' },
      opts: [{ ar: 'كسر الجهاز', en: 'Break the device' }, { ar: 'إعادة تشغيل الجهاز', en: 'Restart the device' }, { ar: 'حذف الملفات', en: 'Delete the files' }, { ar: 'تغيير الخلفية', en: 'Change the wallpaper' }],
      ans: 1,
      exp: { ar: 'أعد تشغيل الجهاز وحاول مرة أخرى، ثم تحقق من التحديث.', en: 'Restart the device and try again, then check for updates.' },
    },
    {
      type: 'mcq',
      q: { ar: 'توجد ملفات Word غالبًا في مجلد ........', en: 'Word files are usually found in the ........ folder.' },
      opts: [{ ar: 'Pictures', en: 'Pictures' }, { ar: 'Music', en: 'Music' }, { ar: 'Documents', en: 'Documents' }, { ar: 'Search', en: 'Search' }],
      ans: 2,
      exp: { ar: 'إذا كنت تبحث عن ملف Word ابحث في مجلد المستندات Documents.', en: 'Search the Documents folder for Word files.' },
    },
    {
      type: 'mcq',
      q: { ar: 'توجد الصور عادة في مجلد ........', en: 'Pictures are usually found in the ........ folder.' },
      opts: [{ ar: 'Videos', en: 'Videos' }, { ar: 'Music', en: 'Music' }, { ar: 'Documents', en: 'Documents' }, { ar: 'Pictures', en: 'Pictures' }],
      ans: 3,
      exp: { ar: 'إذا كنت تبحث عن صورة ابحث في مجلد الصور Pictures.', en: 'Look in the Pictures folder for images.' },
    },
    {
      type: 'tf',
      q: { ar: 'يُعتبر تحديث البرمجيات من الحلول المقترحة لحل مشكلة عدم التمكّن من فتح التطبيقات.', en: 'Updating software is one of the suggested fixes for an app that will not open.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: تحقق من أن برنامجك محدّث لآخر إصدار.', en: 'True: check the program is updated to the latest version.' },
    },
    {
      type: 'tf',
      q: { ar: 'لحل مشكلة عطل فأرة التحكم (Mouse) يتم الضغط على Alt+Ctrl+Del.', en: 'To fix a mouse fault, press Alt+Ctrl+Del.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: Alt+Ctrl+Del لحل مشكلة تجمّد الشاشة، أما الفأرة فتُفحص التوصيلات.', en: 'False: Alt+Ctrl+Del fixes a frozen screen; a mouse needs its connection checked.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'نستخدم مربع ........ بجانب زر البدء للعثور على الملفات.', en: 'We use the ........ box next to the Start button to find files.' },
      opts: [{ ar: 'البحث', en: 'search' }, { ar: 'الإغلاق', en: 'close' }, { ar: 'التحكم', en: 'control' }, { ar: 'التعليمات', en: 'help' }],
      ans: 0,
      exp: { ar: 'مربع البحث بجانب زر البدء يساعد في العثور على الملفات.', en: 'The search box next to Start helps find files.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' },
    },
    {
      type: 'mcq',
      q: { ar: 'غلق الجهاز وإعادة تشغيله يساعد على ........', en: 'Shutting down and restarting the device helps to ........' },
      opts: [{ ar: 'حذف البرامج', en: 'delete programs' }, { ar: 'حل بعض المشكلات', en: 'solve some problems' }, { ar: 'تغيير الخلفية', en: 'change the wallpaper' }, { ar: 'زيادة الصوت', en: 'increase the volume' }],
      ans: 1,
      exp: { ar: 'إعادة التشغيل حل للعديد من المشكلات مثل عدم فتح التطبيق أو تجمّد الشاشة.', en: 'A restart solves many problems, such as an app not opening or a frozen screen.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' },
    },
    {
      type: 'tf',
      q: { ar: 'جميع المشكلات التكنولوجية لها حل واحد فقط.', en: 'All technology problems have only one solution.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: لكل مشكلة حلول ممكنة متعددة، وبعضها يحتاج استبدال القطعة أو طلب المساعدة.', en: 'False: each problem has several possible solutions, some needing a replacement part or help.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الخامس', en: 'Test Yourself — Lesson 5' },
    },
  ],
};
