import { Lesson } from '../../types/academy';

export const LESSON_03: Lesson = {
  id: 2,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 3,
  title: { ar: 'أنظمة التشغيل', en: 'Operating Systems' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'نستخدم أجهزتنا في أشياء كثيرة: اللعب، كتابة الملاحظات، وتصفح الإنترنت. لكن كيف يحدث كل ذلك؟ من الذي يدير الجهاز ويشغّل البرامج؟ في هذا الدرس نتعرّف على البرمجيات وأنظمة التشغيل ووحدة المعالجة المركزية.',
    en: 'We use our devices for many things: playing, writing notes, and browsing the Internet. But how does all that happen? Who manages the device and runs the programs? In this lesson we meet software, operating systems and the CPU.',
  },
  objectives: [
    { ar: 'يشرح العمليات الرئيسة الخاصة بأنظمة التشغيل والبرمجيات.', en: 'Explain the main operations of operating systems and software.' },
    { ar: 'يفرّق بين الأجهزة والبرمجيات.', en: 'Distinguish between hardware and software.' },
    { ar: 'يستنتج أنواع الأجهزة.', en: 'Infer the types of devices.' },
  ],
  summary: {
    ar: 'تنقسم البرمجيات (Software) إلى البرامج التطبيقية وأنظمة التشغيل. البرامج التطبيقية مثل برنامج معالجة النصوص Word لكتابة النصوص وتنسيقها وإدراج الصور (ويُستخدم في كتابة تقرير للمدرسة)، وبرنامج الجداول الحسابية Excel، وبرنامج العروض التقديمية PowerPoint. نظام التشغيل (Operating Systems) أحد البرمجيات الضرورية لتشغيل الكمبيوتر؛ يفتح البرامج ويشغّلها، ومثاله ويندوز (Windows). ووحدة المعالجة المركزية (CPU) هي الجزء المسؤول عن معالجة البيانات: يكتب التلميذ في برنامج Word، ثم يرسل نظام التشغيل البيانات إلى وحدة المعالجة المركزية، فتعالجها وترسل المعلومات إلى نظام التشغيل، الذي يستقبلها ويعرضها على الشاشة.',
    en: 'Software is divided into application software and operating systems. Application software includes Microsoft Word for writing, formatting and inserting pictures (used to write a school report), Excel for spreadsheets, and PowerPoint for presentations. An operating system is one of the programs essential to running a computer: it opens programs and runs them, for example Windows. The CPU (Central Processing Unit) is the part responsible for processing data: a student types in Word, the operating system sends the data to the CPU, which processes it and sends the information back to the operating system, which displays it on the screen.',
  },
  detailedSections: [
    {
      heading: { ar: 'البرمجيات (Software)', en: 'Software' },
      layout: 'grid',
      items: [
        {
          title: { ar: 'البرامج التطبيقية', en: 'Application Software' },
          description: { ar: 'برامج تؤدي مهامًا محددة للمستخدم.', en: 'Programs that perform specific tasks for the user.' },
          points: [
            { ar: 'معالج النصوص Word: لكتابة النصوص وتنسيقها وإدراج الصور، ويُستخدم في كتابة تقرير للمدرسة.', en: 'Microsoft Word: writing and formatting text and inserting pictures; used to write a school report.' },
            { ar: 'برنامج الجداول الحسابية Excel.', en: 'Excel spreadsheet program.' },
            { ar: 'برنامج العروض التقديمية PowerPoint.', en: 'PowerPoint presentation program.' },
          ],
        },
        {
          title: { ar: 'أنظمة التشغيل', en: 'Operating Systems' },
          description: { ar: 'أحد البرمجيات الضرورية لتشغيل الكمبيوتر؛ يفتح البرامج ويشغّلها. مثال: ويندوز (Windows).', en: 'One of the programs essential for running a computer; it opens and runs programs. Example: Windows.' },
        },
        {
          title: { ar: 'وحدة المعالجة المركزية (CPU)', en: 'Central Processing Unit (CPU)' },
          description: { ar: 'الجزء المسؤول عن معالجة البيانات في جهاز الكمبيوتر.', en: 'The part responsible for processing data in the computer.' },
        },
      ],
    },
    {
      heading: { ar: 'كيفية معالجة البيانات في برنامج مايكروسوفت وورد', en: 'How Data Is Processed in Microsoft Word' },
      layout: 'steps',
      items: [
        { title: { ar: 'الكتابة', en: 'Typing' }, description: { ar: 'يكتب التلميذ في برنامج مايكروسوفت وورد.', en: 'The student types in Microsoft Word.' } },
        { title: { ar: 'إرسال البيانات', en: 'Sending the data' }, description: { ar: 'يرسل نظام التشغيل البيانات إلى وحدة المعالجة المركزية (CPU).', en: 'The operating system sends the data to the CPU.' } },
        { title: { ar: 'المعالجة', en: 'Processing' }, description: { ar: 'تعالج وحدة المعالجة المركزية البيانات، ثم ترسل المعلومات إلى نظام التشغيل.', en: 'The CPU processes the data and sends the information to the operating system.' } },
        { title: { ar: 'العرض', en: 'Display' }, description: { ar: 'يستقبل نظام التشغيل المعلومات ويعرضها على الشاشة.', en: 'The operating system receives the information and displays it on the screen.' } },
      ],
    },
    {
      heading: { ar: 'معلومة إثرائية', en: 'Extra Tip' },
      layout: 'list',
      items: [
        {
          title: { ar: 'احفظ عملك دائمًا', en: 'Always save your work' },
          description: { ar: 'إذا حدثت مشكلة في البرنامج قبل أن يطلب نظام التشغيل من وحدة المعالجة المركزية (CPU) حفظ كل شيء، قد تفقد عملك؛ لذلك يجب أن تحفظ عملك باستمرار.', en: 'If a problem happens in the program before the operating system asks the CPU to save everything, you may lose your work; so you should save your work continuously.' },
        },
      ],
    },
  ],
  terms: [
    { term: { ar: 'البرمجيات (Software)', en: 'Software' }, def: { ar: 'البرامج التي تعمل على الجهاز، وتنقسم إلى برامج تطبيقية وأنظمة تشغيل.', en: 'The programs that run on a device, divided into application software and operating systems.' } },
    { term: { ar: 'نظام التشغيل', en: 'Operating System' }, def: { ar: 'أحد البرمجيات الضرورية لتشغيل الكمبيوتر، يفتح البرامج ويشغّلها، مثل ويندوز.', en: 'A program essential for running the computer; it opens and runs programs, such as Windows.' } },
    { term: { ar: 'وحدة المعالجة المركزية (CPU)', en: 'CPU' }, def: { ar: 'الجزء المسؤول عن معالجة البيانات في الجهاز.', en: 'The part responsible for processing data.' } },
    { term: { ar: 'البرامج التطبيقية', en: 'Application Software' }, def: { ar: 'برامج تؤدي مهامًا محددة مثل Word وExcel وPowerPoint.', en: 'Programs that perform specific tasks such as Word, Excel and PowerPoint.' } },
  ],
  examples: [
    { text: { ar: 'تكتب تقريرًا للمدرسة في برنامج Word، ثم تنسّق النص وتدرج صورة داخل التقرير.', en: 'You write a school report in Word, then format the text and insert a picture into the report.' }, enriched: true },
    { text: { ar: 'تفتح برنامج PowerPoint لتعدّ عرضًا تقديميًا أمام زملائك.', en: 'You open PowerPoint to prepare a presentation for your classmates.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'البرمجيات', en: 'Software' },
    branches: [
      {
        title: { ar: 'البرامج التطبيقية', en: 'Application software' },
        color: '#22c55e',
        children: [
          { label: { ar: 'Word', en: 'Word' }, info: { ar: 'معالجة النصوص وكتابة التقارير.', en: 'Word processing and reports.' } },
          { label: { ar: 'Excel', en: 'Excel' }, info: { ar: 'الجداول الحسابية.', en: 'Spreadsheets.' } },
          { label: { ar: 'PowerPoint', en: 'PowerPoint' }, info: { ar: 'العروض التقديمية.', en: 'Presentations.' } },
        ],
      },
      {
        title: { ar: 'أنظمة التشغيل', en: 'Operating systems' },
        color: '#f59e0b',
        children: [
          { label: { ar: 'Windows', en: 'Windows' }, info: { ar: 'مثال لنظام تشغيل يفتح البرامج ويشغّلها.', en: 'An example of an OS that opens and runs programs.' } },
          { label: { ar: 'وظيفته', en: 'Its job' }, info: { ar: 'ضروري لتشغيل الكمبيوتر وإدارة البرامج.', en: 'Essential to run the computer and manage programs.' } },
        ],
      },
      {
        title: { ar: 'معالجة البيانات', en: 'Processing data' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'CPU', en: 'CPU' }, info: { ar: 'تعالج البيانات وترسل المعلومات لنظام التشغيل.', en: 'Processes data and sends information to the OS.' } },
          { label: { ar: 'الشاشة', en: 'Screen' }, info: { ar: 'تعرض المعلومات.', en: 'Displays the information.' } },
        ],
      },
    ],
  },
  modelType: 'html',
  activityType: 'osSelector',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'إحدى البرمجيات التي تُستخدم في تشغيل الكمبيوتر:', en: 'Which is one of the programs used to run the computer?' },
      opts: [{ ar: 'Google Chrome', en: 'Google Chrome' }, { ar: 'Windows', en: 'Windows' }, { ar: 'PowerPoint', en: 'PowerPoint' }, { ar: 'Word', en: 'Word' }],
      ans: 1,
      exp: { ar: 'Windows نظام تشغيل، وهو من البرمجيات الضرورية لتشغيل الكمبيوتر.', en: 'Windows is an operating system, essential for running the computer.' },
    },
    {
      type: 'mcq',
      q: { ar: 'تُعتبر ........ من مكونات جهاز الكمبيوتر المسؤولة عن التحكم في البيانات ومعالجتها.', en: '........ is the computer component responsible for controlling and processing data.' },
      opts: [{ ar: 'لوحة المفاتيح', en: 'Keyboard' }, { ar: 'وحدة المعالجة المركزية (CPU)', en: 'CPU' }, { ar: 'أنظمة التشغيل', en: 'Operating systems' }, { ar: 'برنامج Word', en: 'Word' }],
      ans: 1,
      exp: { ar: 'وحدة المعالجة المركزية هي الجزء المسؤول عن معالجة البيانات.', en: 'The CPU is the part that processes data.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يُستخدم برنامج ........ لكتابة النصوص وتنسيقها وإدراج الصور.', en: 'The ........ program is used to write and format text and insert pictures.' },
      opts: [{ ar: 'Google', en: 'Google' }, { ar: 'PowerPoint', en: 'PowerPoint' }, { ar: 'Windows', en: 'Windows' }, { ar: 'Word', en: 'Word' }],
      ans: 3,
      exp: { ar: 'Word برنامج معالجة نصوص لكتابة النصوص وتنسيقها وإدراج الصور.', en: 'Word is a word processor for writing, formatting and inserting pictures.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يستقبل نظام التشغيل ........ من وحدة المعالجة المركزية (CPU)، ثم يعرضها على الشاشة.', en: 'The operating system receives ........ from the CPU, then displays it on the screen.' },
      opts: [{ ar: 'لوحة المفاتيح', en: 'The keyboard' }, { ar: 'الطابعة', en: 'The printer' }, { ar: 'المعلومات', en: 'The information' }, { ar: 'الشاشة', en: 'The screen' }],
      ans: 2,
      exp: { ar: 'وحدة المعالجة ترسل المعلومات إلى نظام التشغيل ليعرضها على الشاشة.', en: 'The CPU sends information to the OS to display on the screen.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أحد أمثلة أنظمة التشغيل:', en: 'One example of an operating system is:' },
      opts: [{ ar: 'Windows', en: 'Windows' }, { ar: 'Word', en: 'Word' }, { ar: 'Excel', en: 'Excel' }, { ar: 'PowerPoint', en: 'PowerPoint' }],
      ans: 0,
      exp: { ar: 'Windows نظام تشغيل، أما Word وExcel وPowerPoint فبرامج تطبيقية.', en: 'Windows is an OS; Word, Excel and PowerPoint are application programs.' },
    },
    {
      type: 'mcq',
      q: { ar: 'عند الكتابة في برنامج Word تظهر الكلمات على ........', en: 'When typing in Word, the words appear on the ........' },
      opts: [{ ar: 'الطابعة', en: 'printer' }, { ar: 'الشاشة', en: 'screen' }, { ar: 'المعالج', en: 'processor' }, { ar: 'السماعات', en: 'speakers' }],
      ans: 1,
      exp: { ar: 'نظام التشغيل يعرض المعلومات على الشاشة.', en: 'The OS displays the information on the screen.' },
    },
    {
      type: 'tf',
      q: { ar: 'نظام التشغيل هو البرنامج الرئيسي الذي يفتح البرامج ويشغّلها.', en: 'The operating system is the main program that opens and runs programs.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: نظام التشغيل ضروري لتشغيل الكمبيوتر ويفتح البرامج ويشغّلها.', en: 'True: the OS is essential and opens and runs programs.' },
    },
    {
      type: 'tf',
      q: { ar: 'برنامج Excel من أمثلة أنظمة التشغيل.', en: 'Excel is an example of an operating system.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: Excel برنامج جداول حسابية تطبيقي وليس نظام تشغيل.', en: 'False: Excel is an application spreadsheet program.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'الجزء المسؤول عن معالجة البيانات هو ........', en: 'The part responsible for processing data is ........' },
      opts: [{ ar: 'الشاشة', en: 'The screen' }, { ar: 'لوحة المفاتيح', en: 'The keyboard' }, { ar: 'الفأرة', en: 'The mouse' }, { ar: 'وحدة المعالجة المركزية', en: 'The CPU' }],
      ans: 3,
      exp: { ar: 'وحدة المعالجة المركزية (CPU) تعالج البيانات.', en: 'The CPU processes data.' },
      frequency: 3,
      source: { ar: 'اختر نفسك — الدرس الثالث', en: 'Test Yourself — Lesson 3' },
    },
    {
      type: 'mcq',
      q: { ar: 'يرسل ........ البيانات إلى وحدة المعالجة المركزية (CPU) لمعالجتها.', en: '........ sends the data to the CPU for processing.' },
      opts: [{ ar: 'مكبر الصوت', en: 'The speaker' }, { ar: 'نظام التشغيل', en: 'The operating system' }, { ar: 'مركب الكلام', en: 'The speech synthesizer' }, { ar: 'GPS', en: 'GPS' }],
      ans: 1,
      exp: { ar: 'نظام التشغيل هو الذي يرسل البيانات إلى وحدة المعالجة المركزية.', en: 'The OS sends data to the CPU.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الثالث', en: 'Test Yourself — Lesson 3' },
    },
    {
      type: 'tf',
      q: { ar: 'التطبيقات لا تحتاج إلى نظام تشغيل لتعمل.', en: 'Applications do not need an operating system to work.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: نظام التشغيل يفتح البرامج ويشغّلها، فهو ضروري لعمل التطبيقات.', en: 'False: the OS opens and runs programs, so apps need it.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الثالث', en: 'Test Yourself — Lesson 3' },
    },
  ],
};
