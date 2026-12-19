import { Lesson } from '../../types/academy';

export const LESSON_02: Lesson = {
  id: 1,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 2,
  title: { ar: 'أجهزة الحاسب ومكوناتها', en: 'Computers and Their Components' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'هل سبق لك استخدام جهاز الحاسب الآلي؟ وهل يمكن اعتبار الهاتف المحمول والتابلت من أجهزة الحاسب الآلي؟ في هذا الدرس نتعرّف على أشكال أجهزة الحاسب ومكوناتها، وكيف تعمل.',
    en: 'Have you used a computer before? Can the mobile phone and tablet count as computers? In this lesson we meet the shapes of computers, their components, and how they work.',
  },
  objectives: [
    { ar: 'يصنّف أنواع أجهزة الكمبيوتر المختلفة.', en: 'Classify the different types of computers.' },
    { ar: 'يفرّق بين وحدات الإدخال ووحدات الإخراج.', en: 'Tell input units apart from output units.' },
    { ar: 'يفرّق بين مفهوم البيانات والمعلومات.', en: 'Tell the meaning of data from that of information.' },
  ],
  summary: {
    ar: 'جهاز الحاسب الآلي (الكمبيوتر) جهاز إلكتروني يقوم بتخزين ومعالجة واسترجاع البيانات، ومن استخداماته: الكتابة، وتصفح الإنترنت، وممارسة الألعاب الإلكترونية عليه، وإنشاء العروض التقديمية والفيديوهات. وتأتي أجهزة الحاسب الآلي بعدة أشكال وأحجام: الأجهزة المكتبية، والحواسيب المحمولة، والأجهزة اللوحية، وأجهزة اللمس. وتتكون من مكونات ملموسة (Hardware) وبرامج (Software)، والمكونات الملموسة تنقسم إلى أجهزة إدخال وأجهزة إخراج. فأجهزة الإدخال: الفأرة، ولوحة المفاتيح، وشاشة اللمس، والميكروفون، والكاميرا. وأجهزة الإخراج: الشاشة العادية، ومكبرات الصوت، والطابعة، وجهاز برايل للمكفوفين، ومركّب الكلام الذي يساعد "غير الناطقين" من ذوي الاحتياجات الخاصة على استخدام جهاز الحاسب الآلي. ويعمل الحاسب الآلي بالخطوات التالية: استقبال البيانات (Data)، ومعالجة البيانات، وعرض النتائج "المعلومات" (Information) عن طريق أجهزة "وحدات الإخراج". وتعتمد جودة المخرجات على البيانات المُدخلة، وعلى مدى معرفة المستخدم بكيفية استخدام الأجهزة، وأهم جزء في نظام الحاسب الآلي هو "المستخدم (User)".',
    en: 'A computer is an electronic device that stores, processes and retrieves data. Its uses include writing, browsing the Internet, playing electronic games, and creating presentations and videos. Computers come in several shapes and sizes: desktop, laptop, tablet and touch devices. They are made of tangible components (hardware) and programs (software), and the hardware divides into input devices and output devices. Input devices: mouse, keyboard, touch screen, microphone, camera. Output devices: the ordinary screen, speakers, printer, Braille device for blind people, and the speech synthesizer, which helps non-speaking people with special needs use a computer. A computer works in these steps: receiving data, processing the data, and displaying the results "information" through output units. Output quality depends on the input data and on how well the user knows how to use the devices, and the most important part of the computer system is the user.',
  },
  detailedSections: [
    {
      heading: { ar: 'جهاز الحاسب الآلي (الكمبيوتر)', en: 'The Computer' },
      layout: 'list',
      items: [
        { title: { ar: 'التعريف', en: 'Definition' }, description: { ar: 'جهاز إلكتروني يقوم بتخزين ومعالجة واسترجاع البيانات.', en: 'An electronic device that stores, processes and retrieves data.' } },
        { title: { ar: 'استخداماته', en: 'Its uses' }, description: { ar: 'الكتابة؛ تصفح الإنترنت؛ ممارسة الألعاب الإلكترونية عليه؛ إنشاء العروض التقديمية والفيديوهات.', en: 'Writing; browsing the Internet; playing electronic games; creating presentations and videos.' } },
      ],
    },
    {
      heading: { ar: 'أشكال أجهزة الحاسب الآلي', en: 'Shapes of Computers' },
      layout: 'grid',
      items: [
        { title: { ar: 'الأجهزة المكتبية', en: 'Desktop computers' }, description: { ar: 'شكل من أشكال أجهزة الحاسب الآلي.', en: 'One shape of computer.' } },
        { title: { ar: 'الحواسيب المحمولة', en: 'Laptops' }, description: { ar: 'من أشكال أجهزة الحاسب الآلي.', en: 'One shape of computer.' } },
        { title: { ar: 'الأجهزة اللوحية', en: 'Tablets' }, description: { ar: 'من أشكال أجهزة الحاسب الآلي.', en: 'One shape of computer.' } },
        { title: { ar: 'أجهزة اللمس', en: 'Touch devices' }, description: { ar: 'من أشكال أجهزة الحاسب الآلي.', en: 'One shape of computer.' } },
      ],
    },
    {
      heading: { ar: 'أجهزة الإدخال', en: 'Input Devices' },
      layout: 'grid',
      items: [
        { title: { ar: 'الفأرة', en: 'Mouse' }, description: { ar: 'تُستخدم لتحريك الأشياء على الشاشة.', en: 'Used to move things on the screen.' } },
        { title: { ar: 'لوحة المفاتيح', en: 'Keyboard' }, description: { ar: 'تُستخدم للكتابة وإدخال الحروف والأرقام.', en: 'Used for typing and entering letters and numbers.' } },
        { title: { ar: 'شاشة اللمس', en: 'Touch screen' }, description: { ar: 'تُستخدم لتحريك الأشياء باللمس.', en: 'Used to move things by touch.' } },
        { title: { ar: 'الميكروفون', en: 'Microphone' }, description: { ar: 'يُستخدم لإدخال الأصوات إلى الكمبيوتر.', en: 'Used to enter sounds into the computer.' } },
        { title: { ar: 'الكاميرا', en: 'Camera' }, description: { ar: 'تُستخدم لإدخال الصور إلى الكمبيوتر.', en: 'Used to enter pictures into the computer.' } },
      ],
    },
    {
      heading: { ar: 'أجهزة الإخراج', en: 'Output Devices' },
      layout: 'grid',
      items: [
        { title: { ar: 'الشاشة العادية', en: 'The ordinary screen' }, description: { ar: 'تُستخدم لعرض البيانات والصور ومقاطع الفيديو.', en: 'Used to display data, pictures and videos.' } },
        { title: { ar: 'مكبرات الصوت', en: 'Speakers' }, description: { ar: 'تُستخدم لإخراج الأصوات من جهاز الكمبيوتر.', en: 'Used to output sounds from the computer.' } },
        { title: { ar: 'الطابعة', en: 'Printer' }, description: { ar: 'من أجهزة الإخراج، تطبع ما على الجهاز على الورق.', en: 'An output device that prints what is on the device onto paper.' } },
        { title: { ar: 'جهاز برايل للمكفوفين', en: 'Braille device for the blind' }, description: { ar: 'يسمح للمكفوفين باستخدام الكمبيوتر.', en: 'Lets blind people use the computer.' } },
        { title: { ar: 'مركّب الكلام', en: 'Speech synthesizer' }, description: { ar: 'جهاز يساعد "غير الناطقين" من ذوي الاحتياجات الخاصة على استخدام جهاز الحاسب الآلي.', en: 'A device that helps non-speaking people with special needs use a computer.' } },
      ],
    },
    {
      heading: { ar: 'كيف يعمل الحاسب الآلي؟', en: 'How does a computer work?' },
      layout: 'steps',
      items: [
        { title: { ar: '1. استقبال البيانات (Data)', en: '1. Receiving data' }, description: { ar: 'يقوم الحاسب الآلي باستقبال البيانات.', en: 'The computer receives the data.' } },
        { title: { ar: '2. معالجة البيانات', en: '2. Processing the data' }, description: { ar: 'يقوم الحاسب الآلي بمعالجة البيانات.', en: 'The computer processes the data.' } },
        { title: { ar: '3. عرض النتائج "المعلومات" (Information)', en: '3. Displaying the results "information"' }, description: { ar: 'يعرض النتائج "المعلومات" عن طريق أجهزة "وحدات الإخراج". وتعتمد جودة المخرجات على البيانات المُدخلة، وعلى مدى معرفة المستخدم بكيفية استخدام الأجهزة. وأهم جزء في نظام الحاسب الآلي هو "المستخدم (User)".', en: 'It displays the results "information" through output units. Output quality depends on the input data and on how well the user knows how to use the devices. The most important part of the computer system is the user.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'المكونات الملموسة (Hardware)', en: 'Hardware' }, def: { ar: 'المكونات الملموسة من الحاسب، وتنقسم إلى أجهزة إدخال وأجهزة إخراج.', en: 'The tangible parts of a computer, divided into input and output devices.' } },
    { term: { ar: 'البرامج (Software)', en: 'Software' }, def: { ar: 'الجزء غير الملموس من مكونات الحاسب الآلي.', en: 'The non-tangible part of a computer’s components.' } },
    { term: { ar: 'البيانات (Data)', en: 'Data' }, def: { ar: 'ما يستقبله الحاسب الآلي أولًا ثم يعالجه.', en: 'What the computer receives first and then processes.' } },
    { term: { ar: 'المعلومات (Information)', en: 'Information' }, def: { ar: 'النتائج التي يعرضها الحاسب الآلي عن طريق وحدات الإخراج.', en: 'The results the computer displays through output units.' } },
    { term: { ar: 'مركّب الكلام', en: 'Speech synthesizer' }, def: { ar: 'جهاز يساعد غير الناطقين من ذوي الاحتياجات الخاصة على استخدام الحاسب.', en: 'A device helping non-speaking people with special needs use a computer.' } },
  ],
  examples: [
    { text: { ar: 'الكاميرا تُدخل الصور إلى الكمبيوتر، والطابعة تُخرج ما على الجهاز على الورق.', en: 'The camera inputs pictures to the computer, and the printer outputs what is on the device onto paper.' }, enriched: true },
    { text: { ar: 'التلميذ يكتب بحثًا بلوحة المفاتيح (إدخال) ثم يرى النتيجة على الشاشة (إخراج).', en: 'A student types a report with the keyboard (input) and sees the result on the screen (output).' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'مكونات الحاسب الآلي', en: 'Computer Components' },
    branches: [
      {
        title: { ar: 'مكونات ملموسة', en: 'Hardware' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'أجهزة إدخال', en: 'Input devices' }, info: { ar: 'الفأرة، لوحة المفاتيح، شاشة اللمس، الميكروفون، الكاميرا.', en: 'Mouse, keyboard, touch screen, microphone, camera.' } },
          { label: { ar: 'أجهزة إخراج', en: 'Output devices' }, info: { ar: 'الشاشة، مكبرات الصوت، الطابعة، برايل، مركّب الكلام.', en: 'Screen, speakers, printer, Braille, speech synthesizer.' } },
        ],
      },
      {
        title: { ar: 'برامج', en: 'Software' },
        color: '#a855f7',
        children: [
          { label: { ar: 'Software', en: 'Software' }, info: { ar: 'الجزء غير الملموس.', en: 'The non-tangible part.' } },
        ],
      },
      {
        title: { ar: 'كيف يعمل؟', en: 'How it works' },
        color: '#22c55e',
        children: [
          { label: { ar: 'بيانات', en: 'Data' }, info: { ar: 'استقبال ثم معالجة.', en: 'Receive then process.' } },
          { label: { ar: 'معلومات', en: 'Information' }, info: { ar: 'عرض بالنتائج عبر الإخراج.', en: 'Results shown via output.' } },
          { label: { ar: 'المستخدم', en: 'The user' }, info: { ar: 'أهم جزء في النظام.', en: 'The most important part.' } },
        ],
      },
    ],
  },
  modelType: 'laptop',
  activityType: 'hardwareSorter',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'جهاز إلكتروني وظيفته معالجة البيانات، هو ........', en: 'An electronic device whose job is processing data is ........' },
      opts: [{ ar: 'الطابعة', en: 'the printer' }, { ar: 'الحاسب الآلي', en: 'the computer' }, { ar: 'الشاشة', en: 'the screen' }, { ar: 'مكبر الصوت', en: 'the speaker' }],
      ans: 1,
      exp: { ar: 'جهاز الحاسب الآلي جهاز إلكتروني يقوم بتخزين ومعالجة واسترجاع البيانات.', en: 'A computer is an electronic device that stores, processes and retrieves data.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يُستخدم الحاسب الآلي في ........', en: 'A computer is used for ........' },
      opts: [{ ar: 'الكتابة بالقلم', en: 'writing with a pen' }, { ar: 'ري النباتات', en: 'watering plants' }, { ar: 'ممارسة الرياضة', en: 'practising sport' }, { ar: 'إنشاء الفيديوهات', en: 'creating videos' }],
      ans: 3,
      exp: { ar: 'من استخدامات الحاسب: الكتابة وتصفح الإنترنت والألعاب وإنشاء العروض والفيديوهات.', en: 'Its uses include writing, browsing, games, and creating presentations and videos.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أحد أجهزة الإدخال، ويُستخدم لإدخال الأصوات للكمبيوتر، هو ........', en: 'An input device used to enter sounds into the computer is ........' },
      opts: [{ ar: 'الطابعة', en: 'the printer' }, { ar: 'الشاشة', en: 'the screen' }, { ar: 'الميكروفون', en: 'the microphone' }, { ar: 'مكبرات الصوت', en: 'the speakers' }],
      ans: 2,
      exp: { ar: 'الميكروفون من أجهزة الإدخال ويُدخل الأصوات.', en: 'The microphone is an input device that enters sounds.' },
    },
    {
      type: 'mcq',
      q: { ar: 'تُعتبر ........ من أجهزة الإخراج.', en: '........ is an output device.' },
      opts: [{ ar: 'لوحة المفاتيح', en: 'the keyboard' }, { ar: 'الفأرة', en: 'the mouse' }, { ar: 'الكاميرا', en: 'the camera' }, { ar: 'الطابعة', en: 'the printer' }],
      ans: 3,
      exp: { ar: 'الطابعة من أجهزة الإخراج.', en: 'The printer is an output device.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يقوم الحاسب الآلي باستقبال ........ ثم يعالجها.', en: 'The computer receives ........ then processes it.' },
      opts: [{ ar: 'البيانات', en: 'data' }, { ar: 'المعلومات', en: 'information' }, { ar: 'التنبيهات', en: 'notifications' }, { ar: 'الألوان', en: 'colours' }],
      ans: 0,
      exp: { ar: 'أولًا استقبال البيانات (Data) ثم معالجتها.', en: 'First it receives the data, then processes it.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يعرض الحاسب الآلي ........ عن طريق أجهزة (وحدات) الإخراج.', en: 'The computer displays ........ through output units.' },
      opts: [{ ar: 'المدخلات', en: 'inputs' }, { ar: 'المعلومات', en: 'information' }, { ar: 'الإشعارات', en: 'notifications' }, { ar: 'البيانات', en: 'data' }],
      ans: 1,
      exp: { ar: 'يعرض النتائج "المعلومات" عبر وحدات الإخراج.', en: 'It displays the results, "information", through output units.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أهم جزء في نظام الحاسب الآلي هو ........', en: 'The most important part of the computer system is ........' },
      opts: [{ ar: 'الجهاز', en: 'the device' }, { ar: 'البرنامج', en: 'the program' }, { ar: 'البيانات', en: 'the data' }, { ar: 'المستخدم', en: 'the user' }],
      ans: 3,
      exp: { ar: 'أهم جزء في نظام الحاسب الآلي هو "المستخدم (User)".', en: 'The most important part is the user.' },
    },
    {
      type: 'tf',
      q: { ar: 'يُعتبر التابلت من أجهزة الحاسب الآلي.', en: 'The tablet counts as a computer.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: من أشكال أجهزة الحاسب الآلي الأجهزة اللوحية.', en: 'True: tablets are one of its shapes.' },
    },
    {
      type: 'tf',
      q: { ar: 'يُعد مكبر الصوت من أجهزة الإدخال.', en: 'The speaker is an input device.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: مكبرات الصوت من أجهزة الإخراج.', en: 'False: speakers are output devices.' },
    },
    {
      type: 'tf',
      q: { ar: 'تعتمد جودة المخرجات على جودة البيانات المُدخلة.', en: 'Output quality depends on the quality of the input data.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: تعتمد جودة المخرجات على البيانات المُدخلة وعلى معرفة المستخدم.', en: 'True: it depends on the input data and the user’s knowledge.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'تُستخدم ........ لإدخال الصور إلى الكمبيوتر.', en: '........ is used to enter pictures into the computer.' },
      opts: [{ ar: 'مكبرات الصوت', en: 'the speakers' }, { ar: 'الكاميرا', en: 'the camera' }, { ar: 'لوحة المفاتيح', en: 'the keyboard' }, { ar: 'الطابعة', en: 'the printer' }],
      ans: 1,
      exp: { ar: 'الكاميرا تُدخل الصور إلى الكمبيوتر.', en: 'The camera enters pictures into the computer.' },
      frequency: 2,
      source: { ar: 'تقييمات الكتاب — الدرس الثاني', en: 'Textbook assessments — Lesson 2' },
    },
    {
      type: 'mcq',
      q: { ar: 'يسمح جهاز ........ للمكفوفين باستخدام الكمبيوتر.', en: 'The ........ device lets blind people use a computer.' },
      opts: [{ ar: 'مكبر الصوت', en: 'speaker' }, { ar: 'برايل', en: 'Braille' }, { ar: 'الفأرة', en: 'the mouse' }, { ar: 'الطابعة', en: 'printer' }],
      ans: 1,
      exp: { ar: 'جهاز برايل للمكفوفين من أجهزة الإخراج.', en: 'The Braille device for the blind is an output device.' },
      frequency: 2,
      source: { ar: 'تقييمات الكتاب — الدرس الثاني', en: 'Textbook assessments — Lesson 2' },
    },
    {
      type: 'tf',
      q: { ar: 'المستخدم ليس له دور في عمل الحاسب الآلي.', en: 'The user has no role in how the computer works.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: المستخدم أهم جزء في نظام الحاسب الآلي.', en: 'False: the user is the most important part of the system.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الثاني', en: 'Test Yourself — Lesson 2' },
    },
  ],
};
