import { Lesson } from '../../types/academy';

export const LESSON_06: Lesson = {
  id: 5,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 6,
  title: { ar: 'مصادر جمع البيانات وتحليلها', en: 'Sources of Data Collection and Analysis' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'العلماء في مختلف أنواع العلوم يجمعون البيانات. هل تعرف من أين تأتي البيانات؟ في هذا الدرس نتعرّف على مصادر جمع البيانات، وكيف نحلّلها ونعرضها برسم بياني واضح.',
    en: 'Scientists in every field collect data. Do you know where data comes from? In this lesson we meet the sources of data, how to analyse it, and how to present it in a clear chart.',
  },
  objectives: [
    { ar: 'يحدّد الوسائل الرقمية التي يمكن استخدامها لتنظيم المعلومات.', en: 'Identify the digital tools that can be used to organize information.' },
    { ar: 'يمارس عمليات جمع البيانات من المصادر الرقمية الآمنة.', en: 'Practise collecting data from safe digital sources.' },
    { ar: 'يقترح بعض المصادر الرقمية الآمنة التي يمكن أن يستخدمها.', en: 'Suggest some safe digital sources that can be used.' },
  ],
  summary: {
    ar: 'يمكن أن تأتي البيانات من مصادر متعددة: الكتب، والاستبيانات (استطلاعات الرأي)، والتجارب، والسجلات. ومهما كان مصدر البيانات يجب أن يكون مصدرًا موثوقًا. تحليل البيانات يعني مراجعة النتائج وتفسير معناها. ويمكن تمثيل البيانات بيانيًا والتعبير عنها من خلال برامج مثل الجداول الحسابية (Excel) الذي يساعد على فهم البيانات التي تم جمعها وعرضها بطريقة واضحة وموجزة؛ فمثلًا لمقارنة عدد السكان في مدينتين يمكن استخدام رسم بياني بالأعمدة لإظهار الفرق بينهما بسهولة.',
    en: 'Data can come from several sources: books, questionnaires (opinion polls), experiments, and records. Whatever the source, it must be trustworthy. Analysing data means reviewing the results and interpreting their meaning. Data can be represented in charts and expressed through programs such as Excel, which helps understand the collected data and present it clearly and briefly; to compare the population of two cities, for example, a bar chart shows the difference easily.',
  },
  detailedSections: [
    {
      heading: { ar: 'مصادر جمع البيانات', en: 'Sources of Data Collection' },
      layout: 'grid',
      items: [
        { title: { ar: 'الكتب', en: 'Books' }, description: { ar: 'مصدر موثوق للمعلومات يمكن الرجوع إليه لجمع البيانات.', en: 'A trustworthy source of information to collect data from.' }, tag: { ar: 'موثوق', en: 'Trustworthy' } },
        { title: { ar: 'الاستبيانات (استطلاعات الرأي)', en: 'Questionnaires (Opinion Polls)' }, description: { ar: 'من المصادر الأكثر شيوعًا لجمع البيانات، تُستخدم لاستطلاع آراء عدد كبير من الأشخاص.', en: 'One of the most common sources of data, used to poll the opinions of many people.' }, tag: { ar: 'آراء الناس', en: 'People’s opinions' } },
        { title: { ar: 'التجارب', en: 'Experiments' }, description: { ar: 'إحدى طرق جمع البيانات في المعامل العلمية.', en: 'One way of collecting data in scientific laboratories.' }, tag: { ar: 'المعامل', en: 'Laboratories' } },
        { title: { ar: 'السجلات', en: 'Records' }, description: { ar: 'مصدر من مصادر جمع البيانات يمكن الرجوع إليه.', en: 'A data source that can be referred to.' }, tag: { ar: 'بيانات مسجلة', en: 'Recorded data' } },
      ],
    },
    {
      heading: { ar: 'تحليل البيانات وعرضها', en: 'Analysing and Presenting Data' },
      layout: 'list',
      items: [
        { title: { ar: 'تحليل البيانات', en: 'Analysing data' }, description: { ar: 'يعني مراجعة النتائج وتفسير معناها.', en: 'It means reviewing the results and interpreting their meaning.' } },
        { title: { ar: 'عرض البيانات', en: 'Presenting data' }, description: { ar: 'يمكن تمثيل البيانات بيانيًا والتعبير عنها من خلال البرامج مثل الجداول الحسابية Excel.', en: 'Data can be represented in charts using programs such as Excel.' } },
        { title: { ar: 'برنامج Excel', en: 'Excel' }, description: { ar: 'برنامج يساعد على فهم البيانات التي تم جمعها وعرضها بطريقة واضحة وموجزة.', en: 'A program that helps understand collected data and present it clearly and briefly.' } },
        { title: { ar: 'الرسم البياني بالأعمدة', en: 'Bar chart' }, description: { ar: 'يُستخدم للمقارنة بين الأشياء، مثل مقارنة عدد السكان في مدينتين لإظهار الفرق بينهما بسهولة.', en: 'Used to compare things, such as the population of two cities, showing the difference easily.' } },
      ],
    },
    {
      heading: { ar: 'نشاط من الكتاب', en: 'Textbook Activity' },
      layout: 'list',
      items: [
        {
          title: { ar: 'بيانات أصدقاء أحمد', en: 'Ahmed’s friends’ data' },
          description: { ar: 'سأل أحمد (10) من أصدقائه عن أجهزتهم المفضلة: (3) أصدقاء أجهزتهم المفضلة الهاتف الذكي، و(5) أصدقاء أجهزتهم المفضلة الكمبيوتر المحمول، و(2) أصدقاء أجهزتهم المفضلة الجهاز اللوحي؛ ويُعبّر عن هذه البيانات برسم بياني بالأعمدة.', en: 'Ahmed asked 10 friends about their favourite devices: 3 prefer the smartphone, 5 prefer the laptop, and 2 prefer the tablet; the data is shown in a bar chart.' },
        },
      ],
    },
  ],
  terms: [
    { term: { ar: 'البيانات', en: 'Data' }, def: { ar: 'معلومات تُجمع من مصادر مختلفة مثل الكتب والاستبيانات والتجارب والسجلات.', en: 'Information collected from different sources such as books, questionnaires, experiments and records.' } },
    { term: { ar: 'الاستبيانات (استطلاعات الرأي)', en: 'Questionnaires' }, def: { ar: 'من المصادر الأكثر شيوعًا لجمع البيانات وآراء الناس.', en: 'One of the most common sources for collecting data and people’s opinions.' } },
    { term: { ar: 'تحليل البيانات', en: 'Data Analysis' }, def: { ar: 'مراجعة النتائج وتفسير معناها.', en: 'Reviewing results and interpreting their meaning.' } },
    { term: { ar: 'عرض البيانات', en: 'Data Presentation' }, def: { ar: 'تمثيل البيانات بيانيًا والتعبير عنها ببرامج مثل Excel.', en: 'Representing data in charts with programs such as Excel.' } },
    { term: { ar: 'برنامج Excel', en: 'Excel' }, def: { ar: 'برنامج جداول حسابية يساعد على فهم البيانات وعرضها بوضوح.', en: 'A spreadsheet program that helps understand and present data clearly.' } },
  ],
  examples: [
    { text: { ar: 'لمقارنة عدد السكان في مدينتين نستخدم رسمًا بيانيًا بالأعمدة يظهر الفرق بينهما بسهولة.', en: 'To compare the population of two cities we use a bar chart that shows the difference easily.' }, enriched: true },
    { text: { ar: 'رسم بياني بالأعمدة يوضح عدد التلاميذ في الفصل (أ) و(ب) و(ج).', en: 'A bar chart showing the number of students in classes A, B and C.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'البيانات', en: 'Data' },
    branches: [
      {
        title: { ar: 'مصادر جمعها', en: 'Sources' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'الكتب', en: 'Books' }, info: { ar: 'مصدر موثوق.', en: 'A trustworthy source.' } },
          { label: { ar: 'الاستبيانات', en: 'Questionnaires' }, info: { ar: 'استطلاعات الرأي.', en: 'Opinion polls.' } },
          { label: { ar: 'التجارب', en: 'Experiments' }, info: { ar: 'في المعامل العلمية.', en: 'In science labs.' } },
          { label: { ar: 'السجلات', en: 'Records' }, info: { ar: 'بيانات مسجلة.', en: 'Recorded data.' } },
        ],
      },
      {
        title: { ar: 'تحليلها', en: 'Analysing' },
        color: '#a855f7',
        children: [
          { label: { ar: 'مراجعة النتائج', en: 'Review results' }, info: { ar: 'وتفسير معناها.', en: 'And interpret their meaning.' } },
        ],
      },
      {
        title: { ar: 'عرضها', en: 'Presenting' },
        color: '#22c55e',
        children: [
          { label: { ar: 'Excel', en: 'Excel' }, info: { ar: 'جداول حسابية ورسوم بيانية.', en: 'Spreadsheets and charts.' } },
          { label: { ar: 'رسم بالأعمدة', en: 'Bar chart' }, info: { ar: 'للمقارنة بين الأشياء.', en: 'For comparing things.' } },
        ],
      },
    ],
  },
  modelType: 'stocks',
  activityType: 'stockSim',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'أي من البرامج التالية تُعد الأفضل في عملية تمثيل البيانات بيانيًا؟', en: 'Which program is best for representing data in charts?' },
      opts: [{ ar: 'برنامج العروض التقديمية PowerPoint', en: 'PowerPoint' }, { ar: 'برنامج الرسام Paint', en: 'Paint' }, { ar: 'برنامج معالجة البيانات Word', en: 'Word' }, { ar: 'برنامج الجداول الحسابية Excel', en: 'Excel' }],
      ans: 3,
      exp: { ar: 'Excel برنامج جداول حسابية يمثّل البيانات برسوم بيانية واضحة.', en: 'Excel represents data in clear charts.' },
    },
    {
      type: 'mcq',
      q: { ar: 'من المصادر الموثوقة التي يمكن الرجوع إليها لجمع المعلومات:', en: 'Which is a trustworthy source for collecting information?' },
      opts: [{ ar: 'استطلاع الرأي والمقابلات والتجارب', en: 'Opinion polls, interviews and experiments' }, { ar: 'مواقع التواصل الاجتماعي', en: 'Social media' }, { ar: 'الفيديوهات الترفيهية', en: 'Entertainment videos' }, { ar: 'الأحاديث الصحفية', en: 'Press gossip' }],
      ans: 0,
      exp: { ar: 'الاستبيانات والمقابلات والتجارب مصادر موثوقة لجمع البيانات.', en: 'Questionnaires, interviews and experiments are trustworthy sources.' },
    },
    {
      type: 'mcq',
      q: { ar: 'مراجعة النتائج وتفسيرها يُسمى بـ ........', en: 'Reviewing results and interpreting them is called ........' },
      opts: [{ ar: 'جمع', en: 'collecting' }, { ar: 'رسم', en: 'drawing' }, { ar: 'حذف', en: 'deleting' }, { ar: 'تحليل', en: 'analysis' }],
      ans: 3,
      exp: { ar: 'تحليل البيانات يعني مراجعة النتائج وتفسير معناها.', en: 'Data analysis means reviewing and interpreting results.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أحد أشهر البرامج التي تُستخدم في تمثيل البيانات:', en: 'One of the most famous programs used to represent data is:' },
      opts: [{ ar: 'Excel', en: 'Excel' }, { ar: 'Google', en: 'Google' }, { ar: 'Chrome', en: 'Chrome' }, { ar: 'Windows', en: 'Windows' }],
      ans: 0,
      exp: { ar: 'Excel هو برنامج الجداول الحسابية المستخدم في تمثيل البيانات.', en: 'Excel is the spreadsheet program used to represent data.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يُستخدم الرسم البياني بـ ........ لإظهار الفرق بين عدد سكان مدينتين.', en: 'A ........ chart is used to show the difference in population between two cities.' },
      opts: [{ ar: 'الحروف', en: 'letters' }, { ar: 'الأعمدة', en: 'bars' }, { ar: 'الدوائر', en: 'circles' }, { ar: 'الخطوات', en: 'steps' }],
      ans: 1,
      exp: { ar: 'الرسم البياني بالأعمدة يظهر الفرق بين القيم بسهولة.', en: 'A bar chart shows the difference between values easily.' },
    },
    {
      type: 'tf',
      q: { ar: 'يجب التأكد من صحة المعلومات التي يتم جمعها عن أي ظاهرة أو مشكلة.', en: 'You must check the accuracy of the information collected about any phenomenon or problem.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: مهما كان مصدر البيانات يجب أن يكون موثوقًا.', en: 'True: whatever the source, the data must be trustworthy.' },
    },
    {
      type: 'tf',
      q: { ar: 'الفيديوهات الترفيهية والأحاديث الصحفية من المصادر الموثوقة لجمع البيانات.', en: 'Entertainment videos and press gossip are trustworthy sources of data.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: ليست من المصادر الموثوقة، فالمصادر الموثوقة مثل الاستبيانات والتجارب والكتب.', en: 'False: they are not trustworthy; reliable sources include questionnaires, experiments and books.' },
    },
    {
      type: 'tf',
      q: { ar: 'يُفضّل التعبير عن البيانات التي تم جمعها بالرسم البياني قبل تحليل البيانات.', en: 'It is better to present collected data in a chart before analysing it.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: عرض البيانات بالرسم البياني يساعد على فهمها ثم تحليلها.', en: 'True: a chart helps understand the data before analysing it.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'يجمع العلماء البيانات من ........', en: 'Scientists collect data from ........' },
      opts: [{ ar: 'مصادر مختلفة', en: 'different sources' }, { ar: 'مصدر واحد', en: 'one source' }, { ar: 'الإنترنت فقط', en: 'the Internet only' }, { ar: 'الكتب فقط', en: 'books only' }],
      ans: 0,
      exp: { ar: 'البيانات تأتي من مصادر متعددة: كتب واستبيانات وتجارب وسجلات.', en: 'Data comes from many sources: books, questionnaires, experiments and records.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس السادس', en: 'Test Yourself — Lesson 6' },
    },
    {
      type: 'mcq',
      q: { ar: 'مصدر البيانات يجب أن يكون ........', en: 'A data source must be ........' },
      opts: [{ ar: 'سريعًا', en: 'fast' }, { ar: 'سهلًا', en: 'easy' }, { ar: 'موثوقًا', en: 'trustworthy' }, { ar: 'قديمًا', en: 'old' }],
      ans: 2,
      exp: { ar: 'مهما كان مصدر البيانات يجب أن يكون موثوقًا.', en: 'Whatever the source, it must be trustworthy.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس السادس', en: 'Test Yourself — Lesson 6' },
    },
    {
      type: 'tf',
      q: { ar: 'برنامج Excel أحد برامج الجداول الحسابية ويساعد على فهم البيانات التي تم جمعها.', en: 'Excel is a spreadsheet program that helps understand collected data.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: Excel يجمع البيانات ويعرضها بوضوح.', en: 'True: Excel collects and presents data clearly.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس السادس', en: 'Test Yourself — Lesson 6' },
    },
  ],
};
