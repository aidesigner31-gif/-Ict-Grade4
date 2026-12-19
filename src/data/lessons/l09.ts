import { Lesson } from '../../types/academy';

export const LESSON_09: Lesson = {
  id: 8,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety and Security Precautions' },
  num: 3,
  title: { ar: 'عمليات البحث على شبكة الإنترنت', en: 'Searching on the Internet' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'كيف تبحث عن المعلومات على الإنترنت بطريقة آمنة وذكية؟ في هذا الدرس نتعلّم استخدام المتصفح بأمان، واختيار الكلمات المفتاحية، ورموز البحث التي تجعل النتائج أدق، وتنظيم وقت الاستخدام.',
    en: 'How do you search for information online safely and smartly? In this lesson we learn to use the browser safely, choose keywords, use search symbols that make results more precise, and organize our time online.',
  },
  objectives: [
    { ar: 'يشرح كيفية استخدام متصفحات الإنترنت على شبكة الإنترنت بطريقة آمنة وصحيحة.', en: 'Explain how to use browsers safely and correctly.' },
    { ar: 'يناقش طريقة اختيار الكلمات المفتاحية لاستخدامها في البحث على شبكة الإنترنت.', en: 'Discuss how to choose keywords for searching the Internet.' },
    { ar: 'يُعد خطة يومية للأوقات المناسبة لاستخدام البرامج والأدوات التكنولوجية.', en: 'Make a daily plan for suitable times to use programs and technology tools.' },
  ],
  summary: {
    ar: 'البحث بأمان يبدأ من استخدام ميزات الأمان في المتصفح: يجب اختيار واستخدام متصفح ينبهك عند دخولك إلى موقع غير آمن أو عند وجود ضرر من تنزيل تطبيق ما، وفي حالة ظهور رسالة تحذير يجب عليك التحدث فورًا مع معلمك أو أحد أفراد أسرتك لحمايتك والتعامل مع الأمر، وتجنب التعامل مع هذا الموقع مرة أخرى. وهناك محركات البحث المخصصة للأطفال التي تتواجد في بعض المتصفحات المشهورة، وتساعد على عرض نتائج مناسبة للعمر الزمني، ويوجد بها تطبيق للرقابة الأبوية ونصائح أمان مفيدة للأطفال. ومشاهدة الفيديوهات عبر الإنترنت أمر ممتع، ولكن يجب استخدام خاصية المرشحات (الفلاتر) لأنها تساعد على اختيار مواقع مناسبة لك وتجنب الفيديوهات غير اللائقة. واختيار فترات زمنية قصيرة أثناء البحث يساعد على تحقيق توازن صحي بين الترفيه وباقي جوانب الحياة، ومنع الإفراط في الاستخدام الذي يقلل الآثار السلبية مثل إجهاد العين وقلة الحركة وضعف التركيز، وممارسة أنشطة أخرى مفيدة مثل الرياضة والقراءة. وللبحث بذكاء: البحث البسيط يتم عادةً عبر الكتابة، وعند البحث عن معلومة في صورة يمكنك استخدام الصورة نفسها بدلًا من الكلمات عن طريق زر الكاميرا؛ وتستخدم الرموز لتحسين النتائج: علامة (+) قبل الكلمة لتضمينها، وعلامة (-) قبل الكلمة لاستبعادها، وعلامتا الاقتباس " " للبحث عن عبارة محددة بالضبط.',
    en: 'Safe searching starts with the browser’s safety features: choose and use a browser that warns you when you enter an unsafe site or when downloading an app is harmful, and when a warning appears talk at once with your teacher or a family member so they protect you and deal with it, and avoid dealing with that site again. Child-friendly search engines exist in some popular browsers, show results suitable for your age, and include parental control and useful safety tips for children. Watching videos online is fun, but you should use filters because they help you pick suitable sites and avoid unsuitable videos. Choosing short time periods while searching helps keep a healthy balance between entertainment and the rest of life, prevents overuse that brings negative effects such as eye strain, little movement and weak focus, and leaves time for other useful activities such as sport and reading. To search smartly: a simple search is usually by typing, and to find information in a picture you can use the picture itself instead of words using the camera button; symbols improve results: (+) before a word to include it, (-) before a word to exclude it, and quotation marks " " to search an exact phrase.',
  },
  detailedSections: [
    {
      heading: { ar: 'البحث بأمان', en: 'Searching Safely' },
      layout: 'steps',
      items: [
        {
          title: { ar: '1. استخدام ميزات الأمان في المتصفح', en: '1. Use the browser’s safety features' },
          description: { ar: 'يجب اختيار واستخدام متصفح: ينبهك عند دخولك إلى موقع غير آمن أو عند وجود ضرر من تنزيل تطبيق ما. في حالة ظهور رسالة تحذير يجب عليك: التحدث فورًا مع معلمك أو أحد أفراد أسرتك لحمايتك والتعامل مع الأمر؛ تجنب التعامل مع هذا الموقع مرة أخرى.', en: 'Choose and use a browser that warns you when you enter an unsafe site or when downloading an app is harmful. When a warning appears: talk at once with your teacher or a family member to protect you and deal with it; avoid dealing with that site again.' },
        },
        {
          title: { ar: '2. محركات البحث المخصصة للأطفال', en: '2. Child-friendly search engines' },
          description: { ar: 'تتواجد في بعض المتصفحات المشهورة؛ تساعد على عرض نتائج مناسبة للعمر الزمني؛ يوجد بها تطبيق للرقابة الأبوية ونصائح أمان مفيدة للأطفال. مثال: محرك البحث Kiddle المخصص للأطفال.', en: 'They exist in some popular browsers; they show results suitable for your age; they include parental control and useful safety tips for children. Example: Kiddle, a search engine for children.' },
        },
        {
          title: { ar: '3. مرشحات (فلاتر) الفيديوهات', en: '3. Video filters' },
          description: { ar: 'مشاهدة الفيديوهات عبر الإنترنت (أونلاين) أمر ممتع، ولكن يجب استخدام خاصية المرشحات (الفلاتر) لأنها تساعد على: اختيار مواقع مناسبة لك؛ تجنب الفيديوهات غير اللائقة.', en: 'Watching videos online is fun, but you should use filters because they help you: choose suitable sites; avoid unsuitable videos.' },
        },
      ],
    },
    {
      heading: { ar: 'تنظيم وقت استخدام الإنترنت', en: 'Organizing Your Time Online' },
      layout: 'list',
      items: [
        { title: { ar: 'فترات زمنية قصيرة', en: 'Short time periods' }, description: { ar: 'اختيار فترات زمنية قصيرة أثناء البحث على شبكة الإنترنت يساعد على: تحقيق توازن صحي بين الترفيه وباقي جوانب الحياة؛ منع الإفراط في الاستخدام؛ مما يقلل الآثار السلبية (إجهاد العين، قلة الحركة، ضعف التركيز)؛ ممارسة أنشطة أخرى مفيدة (مثل: الرياضة والقراءة)؛ مما يؤدي إلى نمط حياة أكثر توازنًا وصحة.', en: 'Choosing short periods while searching helps: keep a healthy balance between entertainment and the rest of life; prevent overuse, which reduces negative effects (eye strain, little movement, weak focus); leave time for other useful activities such as sport and reading, leading to a more balanced, healthy lifestyle.' } },
      ],
    },
    {
      heading: { ar: 'البحث بذكاء', en: 'Searching Smartly' },
      layout: 'steps',
      items: [
        {
          title: { ar: '1. البحث باستخدام الصور', en: '1. Searching with images' },
          description: { ar: 'البحث البسيط على الإنترنت يتم عادةً عبر الكتابة؛ وعند البحث عن معلومة في صورة، يمكنك استخدام الصورة نفسها بدلًا من الكلمات؛ ويُستخدم زر الكاميرا لرفع الصورة.', en: 'A simple search is usually by typing; to find information in a picture you can use the picture itself instead of words; the camera button is used to upload the picture.' },
        },
        {
          title: { ar: '2. الرمز +', en: '2. The + symbol' },
          description: { ar: 'بعض محركات البحث تتجاهل بعض الكلمات، مثل: (how, and, the, where, or)؛ لتضمين أي كلمة في نتائج البحث يمكن وضع علامة (+) قبلها.', en: 'Some search engines ignore certain words, such as how, and, the, where, or; to include any word in the results put (+) before it.' },
        },
        {
          title: { ar: '3. الرمز -', en: '3. The - symbol' },
          description: { ar: 'لتجنب نتائج مرتبطة بكلمات معينة اكتب علامة (-) قبل الكلمة التي تريد استبعادها.', en: 'To avoid results linked to certain words, write (-) before the word you want to exclude.' },
        },
        {
          title: { ar: '4. علامتا الاقتباس " "', en: '4. Quotation marks " "' },
          description: { ar: 'تُستخدم للبحث عن عبارة محددة بالضبط، وذلك بوضعها بين علامتي اقتباس؛ يساعد هذا الإجراء في الحصول على نتائج دقيقة بنفس الصياغة.', en: 'Used to search an exact phrase by putting it between quotation marks; this gives precise results with the same wording.' },
        },
      ],
    },
  ],
  terms: [
    { term: { ar: 'المتصفح', en: 'Browser' }, def: { ar: 'برنامج نستخدمه للدخول إلى المواقع على شبكة الإنترنت، ومنه ما ينبهك للمواقع غير الآمنة.', en: 'A program used to open websites; some warn you about unsafe sites.' } },
    { term: { ar: 'محرك البحث المخصص للأطفال', en: 'Child-friendly search engine' }, def: { ar: 'محرك بحث يعرض نتائج مناسبة للعمر، وبه رقابة أبوية ونصائح أمان، مثل Kiddle.', en: 'A search engine with age-suitable results, parental control and safety tips, such as Kiddle.' } },
    { term: { ar: 'المرشحات (الفلاتر)', en: 'Filters' }, def: { ar: 'خاصية تساعد على اختيار مواقع مناسبة وتجنب الفيديوهات غير اللائقة.', en: 'A feature that helps choose suitable sites and avoid unsuitable videos.' } },
    { term: { ar: 'الكلمات المفتاحية', en: 'Keywords' }, def: { ar: 'الكلمات التي نكتبها في محرك البحث، ويُفضّل أن تكون دقيقة للحصول على نتائج أفضل.', en: 'The words typed into a search engine; precise ones give better results.' } },
    { term: { ar: 'رسالة تحذير', en: 'Warning message' }, def: { ar: 'رسالة تظهر عند محاولة الدخول إلى موقع غير آمن أو تنزيل تطبيق ضار.', en: 'A message shown when entering an unsafe site or downloading a harmful app.' } },
  ],
  examples: [
    { text: { ar: 'للبحث عن نتائج بطولات كرة القدم في مصر: "بطولات كرة القدم" +مصر', en: 'To search football tournament results in Egypt: "football tournaments" +Egypt' }, enriched: true },
    { text: { ar: 'للبحث عن أهمية الماء مع تجنب نتائج التلوث: أهمية الماء -تلوث', en: 'To search the importance of water while avoiding pollution results: importance of water -pollution' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'البحث على الإنترنت', en: 'Searching the Internet' },
    branches: [
      {
        title: { ar: 'البحث بأمان', en: 'Search safely' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'ميزات الأمان', en: 'Safety features' }, info: { ar: 'تنبيه المواقع غير الآمنة.', en: 'Warns about unsafe sites.' } },
          { label: { ar: 'محركات للأطفال', en: 'Child engines' }, info: { ar: 'Kiddle ورقابة أبوية.', en: 'Kiddle and parental control.' } },
          { label: { ar: 'الفلاتر', en: 'Filters' }, info: { ar: 'تجنب الفيديوهات غير اللائقة.', en: 'Avoid unsuitable videos.' } },
        ],
      },
      {
        title: { ar: 'تنظيم الوقت', en: 'Time management' },
        color: '#22c55e',
        children: [
          { label: { ar: 'فترات قصيرة', en: 'Short periods' }, info: { ar: 'توازن وتقليل الإجهاد.', en: 'Balance and less strain.' } },
        ],
      },
      {
        title: { ar: 'البحث بذكاء', en: 'Search smartly' },
        color: '#a855f7',
        children: [
          { label: { ar: 'بحث بالصورة', en: 'Image search' }, info: { ar: 'زر الكاميرا.', en: 'Camera button.' } },
          { label: { ar: '+ و -', en: '+ and -' }, info: { ar: 'تضمين أو استبعاد كلمة.', en: 'Include or exclude a word.' } },
          { label: { ar: '" "', en: '" "' }, info: { ar: 'عبارة محددة بنفس الصياغة.', en: 'An exact phrase.' } },
        ],
      },
    ],
  },
  modelType: 'network',
  activityType: 'searchSim',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'يجب اختيار ........ التي ترسل تنبيهات عند محاولة الدخول إلى موقع غير آمن.', en: 'You should choose ........ that send alerts when you try to enter an unsafe site.' },
      opts: [{ ar: 'المتصفحات', en: 'browsers' }, { ar: 'محركات البحث', en: 'search engines' }, { ar: 'أنظمة التشغيل', en: 'operating systems' }, { ar: 'جداول البيانات', en: 'spreadsheets' }],
      ans: 0,
      exp: { ar: 'ميزات الأمان في المتصفح تنبهك عند الدخول إلى موقع غير آمن.', en: 'Browser safety features warn you about unsafe sites.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يجب استخدام خاصية ........ عند مشاهدة الفيديوهات عبر الإنترنت.', en: 'You should use ........ when watching videos online.' },
      opts: [{ ar: 'المرشحات', en: 'filters' }, { ar: 'البحث', en: 'search' }, { ar: 'الترتيب', en: 'sorting' }, { ar: 'التنظيم', en: 'arranging' }],
      ans: 0,
      exp: { ar: 'المرشحات تساعد على اختيار مواقع مناسبة وتجنب الفيديوهات غير اللائقة.', en: 'Filters help choose suitable sites and avoid unsuitable videos.' },
    },
    {
      type: 'mcq',
      q: { ar: 'البحث البسيط يتم غالبًا عن طريق ........', en: 'A simple search is usually done by ........' },
      opts: [{ ar: 'الرسم', en: 'drawing' }, { ar: 'الكتابة', en: 'typing' }, { ar: 'الطباعة', en: 'printing' }, { ar: 'التصوير', en: 'photographing' }],
      ans: 1,
      exp: { ar: 'البحث البسيط على الإنترنت يتم عادةً عبر الكتابة.', en: 'A simple search is usually done by typing.' },
    },
    {
      type: 'mcq',
      q: { ar: 'للبحث عن معلومة باستخدام صورة نضغط على زر ........', en: 'To search using an image we press the ........ button.' },
      opts: [{ ar: 'الميكروفون', en: 'microphone' }, { ar: 'المسح', en: 'scan' }, { ar: 'الكاميرا', en: 'camera' }, { ar: 'الإغلاق', en: 'close' }],
      ans: 2,
      exp: { ar: 'يُستخدم زر الكاميرا لرفع الصورة والبحث بها.', en: 'The camera button uploads the picture to search with it.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يُستخدم الرمز ........ قبل الكلمات التي تريد أن تتضمنها نتائج البحث.', en: 'The symbol ........ is used before words you want included in the results.' },
      opts: [{ ar: '-', en: '-' }, { ar: '=', en: '=' }, { ar: '+', en: '+' }, { ar: '&', en: '&' }],
      ans: 2,
      exp: { ar: 'علامة (+) قبل الكلمة لتضمينها في نتائج البحث.', en: '(+) before a word includes it in the results.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يُستخدم الرمز ........ قبل الكلمات التي لا تريد أن تشملها نتائج البحث.', en: 'The symbol ........ is used before words you do not want in the results.' },
      opts: [{ ar: '&', en: '&' }, { ar: '=', en: '=' }, { ar: '+', en: '+' }, { ar: '-', en: '-' }],
      ans: 3,
      exp: { ar: 'علامة (-) قبل الكلمة لاستبعادها من النتائج.', en: '(-) before a word excludes it from the results.' },
    },
    {
      type: 'mcq',
      q: { ar: 'للحصول على عبارة بنفس الصياغة نضعها بين علامتي ........', en: 'To get a phrase with the same wording we put it between ........ marks.' },
      opts: [{ ar: '( )', en: '( )' }, { ar: '**', en: '**' }, { ar: '--', en: '--' }, { ar: '" "', en: '" "' }],
      ans: 3,
      exp: { ar: 'علامتا الاقتباس " " للبحث عن عبارة محددة بالضبط.', en: 'Quotation marks " " search an exact phrase.' },
    },
    {
      type: 'tf',
      q: { ar: 'تعرض المتصفحات المخصصة للأطفال محتوى مناسبًا لفئاتهم العمرية.', en: 'Child-friendly browsers show content suitable for children’s ages.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: تساعد على عرض نتائج مناسبة للعمر الزمني.', en: 'True: they show age-suitable results.' },
    },
    {
      type: 'tf',
      q: { ar: 'كل المواقع الإلكترونية الموجودة على شبكة الإنترنت آمنة.', en: 'Every website on the Internet is safe.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: بعض المواقع غير آمنة، ولهذا يحتاج المتصفح إلى ميزات أمان.', en: 'False: some sites are unsafe, which is why browsers need safety features.' },
    },
    {
      type: 'tf',
      q: { ar: 'وضع العبارة بين علامتي اقتباس يساعد في الحصول على نتائج دقيقة بنفس الصياغة.', en: 'Putting a phrase in quotation marks gives precise results with the same wording.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: هذا هو استخدام علامتي الاقتباس.', en: 'True: that is what quotation marks do.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'عندما يُرسل إليك شخص لا تعرفه رسالة تحذيرية عبر شبكة الإنترنت، فيجب عليك ........', en: 'When an unknown person sends you a warning message online, you should ........' },
      opts: [{ ar: 'طلب المساعدة من والدك', en: 'ask your parent for help' }, { ar: 'فتح الرسالة', en: 'open the message' }, { ar: 'نشر الرسالة على الإنترنت', en: 'publish the message' }, { ar: 'إرسال طلب صداقة للمرسل', en: 'send the sender a friend request' }],
      ans: 0,
      exp: { ar: 'التحدث فورًا مع معلمك أو أحد أفراد أسرتك لحمايتك.', en: 'Talk at once with your teacher or a family member to protect you.' },
      frequency: 2,
      source: { ar: 'أجب عن أسئلة الكتاب — الدرس الثالث', en: 'Textbook questions — Lesson 3' },
    },
    {
      type: 'mcq',
      q: { ar: 'من الأفضل كتابة كلمات مفتاحية ........ للحصول على نتائج بحث أفضل.', en: 'It is better to type ........ keywords to get better search results.' },
      opts: [{ ar: 'طويلة جدًا', en: 'very long' }, { ar: 'دقيقة', en: 'precise' }, { ar: 'عشوائية', en: 'random' }, { ar: 'بالأرقام', en: 'numeric' }],
      ans: 1,
      exp: { ar: 'الكلمات المفتاحية الدقيقة تعطي نتائج بحث أفضل.', en: 'Precise keywords give better results.' },
      frequency: 2,
      source: { ar: 'أجب عن أسئلة الكتاب — الدرس الثالث', en: 'Textbook questions — Lesson 3' },
    },
    {
      type: 'tf',
      q: { ar: 'اختيار فترات زمنية قصيرة للبحث على الإنترنت يساعد على منع الإفراط في الاستخدام.', en: 'Choosing short periods for searching online helps prevent overuse.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: يساعد على التوازن وتقليل الآثار السلبية.', en: 'True: it helps balance and reduces negative effects.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الثالث', en: 'Test Yourself — Lesson 3' },
    },
  ],
};
