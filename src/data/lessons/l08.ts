import { Lesson } from '../../types/academy';

export const LESSON_08: Lesson = {
  id: 7,
  unit: 2,
  unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety and Security Precautions' },
  num: 2,
  title: { ar: 'الاستخدام الصحيح والأخلاقي لتكنولوجيا المعلومات', en: 'Correct and Ethical Use of Information Technology' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'أدوات تكنولوجيا المعلومات والاتصالات رائعة، لكن كيف نستخدمها بطريقة صحيحة وأخلاقية؟ في هذا الدرس نتعرّف على أخلاقيات الاستخدام، والقوانين التي تحمي المجتمع على الإنترنت، والآثار الإيجابية والسلبية لهذه الأدوات.',
    en: 'ICT tools are wonderful, but how do we use them correctly and ethically? In this lesson we meet the ethics of use, the laws that protect people online, and the positive and negative effects of these tools.',
  },
  objectives: [
    { ar: 'يشرح مفهوم الاستخدام الصحيح والأخلاقي لتكنولوجيا المعلومات.', en: 'Explain what correct and ethical use of information technology means.' },
    { ar: 'يشرح دور احترام القانون والقواعد الأخلاقية في تنظيم المحتوى الرقمي.', en: 'Explain the role of law and ethical rules in organizing digital content.' },
    { ar: 'يستخدم أدوات تكنولوجيا المعلومات والاتصالات بطريقة مسئولة.', en: 'Use ICT tools in a responsible way.' },
  ],
  summary: {
    ar: 'من أخلاقيات استخدام تكنولوجيا المعلومات: التفكير قبل النشر على الإنترنت، ففكّر جيدًا في الأشخاص الذين تقوم بالإشارة إليهم (Tag)، ويجب سؤال الأصدقاء وأخذ موافقتهم قبل الإشارة إليهم؛ فعند الإشارة إلى شخص ما فإنك تحدّده في منشور أو صورة أو فيديو، وأي شخص لديه حق الوصول إلى حسابك يمكنه رؤية ذلك. وكذلك نسب المعلومات إلى مصادرها: عند البحث عن معلومة لمشاركتها أو لوضعها في عرض تقديمي (PowerPoint) من المهم أن يعرف الآخرون من أين حصلت على هذه المعلومة (مصدر المعلومة). وهناك قوانين تُجرّم الأفعال غير المسؤولة على الإنترنت، منها قانون مكافحة جرائم تقنية المعلومات رقم 175 لسنة 2018م الذي يُجرّم اختراق الحسابات والمواقع والاعتداء على البيانات ونشر الشائعات والأخبار الكاذبة، وقانون حماية البيانات الشخصية رقم 151 لسنة 2020م الذي يهتم بحماية خصوصية الأفراد ويُلزم الجهات بعدم جمع أو استخدام البيانات الشخصية دون الموافقة. وللتكنولوجيا آثار إيجابية مثل الوصول إلى كل ما تحتاجه من معلومات وتحميل الفيديوهات والصور بضغطة زر، وآثار سلبية مثل مصادفة أشياء مزعجة على الإنترنت، وإجهاد العين أو الصداع بسبب الاستخدام المفرط للأجهزة، وأن البحث في جوجل لا يعطي الإجابة الصحيحة أحيانًا. ومن النصائح: استشر معلمك أو أحد أفراد عائلتك قبل الدخول إلى أي موقع جديد، واستخدم الأدوات بحكمة وبأخلاق، واعرف متى تأخذ استراحة، وابقَ نشيطًا واجتماعيًا، وكن مسؤولًا.',
    en: 'The ethics of using ICT include thinking before publishing online: think carefully about the people you tag, and ask your friends and get their consent before tagging them; tagging identifies a person in a post, photo or video, and anyone with access to your account can see it. Also attribute information to its sources: when you find information to share or put in a PowerPoint presentation, others must know where you got it (the source). Laws criminalize irresponsible acts online, including the Anti-Cyber and Information Technology Crimes Law No. 175 of 2018, which criminalizes hacking accounts and websites, attacking data, and spreading rumours and false news, and the Personal Data Protection Law No. 151 of 2020, which protects individuals’ privacy and obliges bodies not to collect or use personal data without consent. Technology has positive effects such as reaching all the information you need and downloading videos and pictures with one click, and negative ones such as meeting annoying things online, eye strain or headache from excessive device use, and Google search sometimes not giving the right answer. Advice: ask your teacher or a family member before entering any new site, use ICT tools wisely and ethically, know when to take a break, stay active and social, and be responsible.',
  },
  detailedSections: [
    {
      heading: { ar: 'أخلاقيات استخدام تكنولوجيا المعلومات', en: 'Ethics of Using Information Technology' },
      layout: 'steps',
      items: [
        {
          title: { ar: '1. التفكير قبل النشر على الإنترنت', en: '1. Think before publishing online' },
          description: { ar: 'عند نشر أي شيء على الإنترنت فكّر جيدًا في الأشخاص الذين تقوم بالإشارة إليهم (Tag)؛ ويجب سؤال الأصدقاء وأخذ موافقتهم قبل الإشارة إليهم. لاحظ أن: عند الإشارة إلى شخص ما فإنك تحدّده في منشور أو صورة أو فيديو، وأي شخص لديه حق الوصول إلى حسابك يمكنه رؤية ذلك.', en: 'When publishing anything online think carefully about the people you tag; ask your friends and get their consent before tagging them. Note: tagging identifies a person in a post, photo or video, and anyone with access to your account can see it.' },
        },
        {
          title: { ar: '2. نسب المعلومات إلى مصادرها', en: '2. Attribute information to its sources' },
          description: { ar: 'عند البحث عن معلومة لمشاركتها أو لوضعها في عرض تقديمي (PowerPoint) من المهم أن يعرف الآخرون من أين حصلت على هذه المعلومة (مصدر المعلومة).', en: 'When you find information to share or put in a PowerPoint presentation, others must know where you got it (the source).' },
        },
      ],
    },
    {
      heading: { ar: 'قوانين الحماية والأمان على الإنترنت', en: 'Protection and Safety Laws Online' },
      layout: 'grid',
      items: [
        { title: { ar: 'قانون مكافحة جرائم تقنية المعلومات رقم 175 لسنة 2018م', en: 'Anti-Cyber Crimes Law No. 175 of 2018' }, description: { ar: 'يُجرّم أفعالًا مثل: اختراق الحسابات والمواقع، الاعتداء على البيانات، نشر الشائعات والأخبار الكاذبة.', en: 'Criminalizes acts such as hacking accounts and websites, attacking data, and spreading rumours and false news.' } },
        { title: { ar: 'قانون حماية البيانات الشخصية رقم 151 لسنة 2020م', en: 'Personal Data Protection Law No. 151 of 2020' }, description: { ar: 'يهتم بحماية خصوصية الأفراد، ويُلزم الجهات بعدم جمع أو استخدام البيانات الشخصية دون الموافقة.', en: 'Protects individuals’ privacy and obliges bodies not to collect or use personal data without consent.' } },
      ],
    },
    {
      heading: { ar: 'الآثار الإيجابية والسلبية لتكنولوجيا المعلومات والاتصالات', en: 'Positive and Negative Effects of ICT' },
      layout: 'compare',
      items: [
        { title: { ar: 'إيجابية', en: 'Positive' }, description: { ar: 'الوصول إلى كل ما تحتاجه من معلومات؛ تحميل الفيديوهات والصور بضغطة زر.', en: 'Reaching all the information you need; downloading videos and pictures with one click.' } },
        { title: { ar: 'سلبية', en: 'Negative' }, description: { ar: 'قد تصادف أشياء مزعجة على الإنترنت؛ تعاني من إجهاد العين أو الصداع بسبب الاستخدام المفرط للأجهزة؛ البحث في جوجل (Google) لا يعطي الإجابة الصحيحة أحيانًا.', en: 'You may meet annoying things online; eye strain or headache from excessive device use; Google search sometimes does not give the right answer.' } },
      ],
    },
    {
      heading: { ar: 'نصائح عند استخدام أدوات التكنولوجيا', en: 'Tips for Using Technology Tools' },
      layout: 'list',
      items: [
        { title: { ar: 'استشر قبل الدخول', en: 'Ask before entering' }, description: { ar: 'استشر معلمك أو أحد أفراد عائلتك قبل الدخول إلى أي موقع جديد.', en: 'Ask your teacher or a family member before entering any new site.' } },
        { title: { ar: 'استخدمها بحكمة وبأخلاق', en: 'Use them wisely and ethically' }, description: { ar: 'استخدم أدوات تكنولوجيا المعلومات والاتصالات بحكمة وبأخلاق.', en: 'Use ICT tools wisely and ethically.' } },
        { title: { ar: 'خذ استراحة', en: 'Take a break' }, description: { ar: 'اعرف متى تأخذ استراحة.', en: 'Know when to take a break.' } },
        { title: { ar: 'ابقَ نشيطًا واجتماعيًا', en: 'Stay active and social' }, description: { ar: 'ابقَ نشيطًا واجتماعيًا، وكن مسؤولًا.', en: 'Stay active and social, and be responsible.' } },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الإشارة (Tag)', en: 'Tag' }, def: { ar: 'تحديد شخص في منشور أو صورة أو فيديو.', en: 'Identifying a person in a post, photo or video.' } },
    { term: { ar: 'مصدر المعلومة', en: 'Information source' }, def: { ar: 'الجهة أو المكان الذي حصلت منه على المعلومة، ويجب ذكره.', en: 'Where the information came from; it must be cited.' } },
    { term: { ar: 'قانون مكافحة جرائم تقنية المعلومات 175/2018', en: 'Anti-Cyber Crimes Law 175/2018' }, def: { ar: 'قانون يُجرّم اختراق الحسابات والمواقع والاعتداء على البيانات ونشر الشائعات.', en: 'A law criminalizing hacking accounts and websites, attacking data and spreading rumours.' } },
    { term: { ar: 'قانون حماية البيانات الشخصية 151/2020', en: 'Personal Data Protection Law 151/2020' }, def: { ar: 'قانون يهتم بحماية خصوصية الأفراد ويمنع جمع بياناتهم أو استخدامها دون موافقة.', en: 'A law protecting privacy and preventing collection or use of personal data without consent.' } },
    { term: { ar: 'الاستخدام المفرط', en: 'Excessive use' }, def: { ar: 'الإفراط في استخدام الأجهزة الإلكترونية، ويسبب إجهاد العين والصداع.', en: 'Overusing electronic devices, causing eye strain and headache.' } },
  ],
  examples: [
    { text: { ar: 'أشار تلميذ إلى صديقه في صورة دون أن يستأذنه، وهذا تصرف غير أخلاقي ويخالف قاعدة أخذ الموافقة.', en: 'A student tags his friend in a photo without asking, which is unethical and breaks the consent rule.' }, enriched: true },
    { text: { ar: 'وضعت في عرضك التقديمي اسم الموقع الذي أخذت منه المعلومة، فنسبت المعلومة إلى مصدرها.', en: 'You put the site you took the information from in your presentation, attributing it to its source.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'الاستخدام الصحيح والأخلاقي', en: 'Correct and Ethical Use' },
    branches: [
      {
        title: { ar: 'الأخلاقيات', en: 'Ethics' },
        color: '#22c55e',
        children: [
          { label: { ar: 'التفكير قبل النشر', en: 'Think before publishing' }, info: { ar: 'خذ موافقة قبل الإشارة Tag.', en: 'Get consent before tagging.' } },
          { label: { ar: 'نسب المعلومات', en: 'Attribute sources' }, info: { ar: 'اذكر مصدر المعلومة.', en: 'Cite the source.' } },
        ],
      },
      {
        title: { ar: 'القوانين', en: 'Laws' },
        color: '#3b82f6',
        children: [
          { label: { ar: '175 لسنة 2018', en: '175 / 2018' }, info: { ar: 'جرائم تقنية المعلومات.', en: 'Cyber crimes.' } },
          { label: { ar: '151 لسنة 2020', en: '151 / 2020' }, info: { ar: 'حماية البيانات الشخصية.', en: 'Personal data protection.' } },
        ],
      },
      {
        title: { ar: 'الآثار', en: 'Effects' },
        color: '#f59e0b',
        children: [
          { label: { ar: 'إيجابية', en: 'Positive' }, info: { ar: 'الوصول للمعلومات وتحميل الوسائط.', en: 'Reaching information and downloading media.' } },
          { label: { ar: 'سلبية', en: 'Negative' }, info: { ar: 'إجهاد العين والصداع.', en: 'Eye strain and headache.' } },
        ],
      },
    ],
  },
  modelType: 'assistive',
  activityType: 'ethicsSorter',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'المقصود بالإشارة (Tag) في منشور أو صورة أو فيديو هو ........', en: 'A tag in a post, photo or video means ........' },
      opts: [{ ar: 'حذف شخص', en: 'deleting a person' }, { ar: 'تحديد شخص', en: 'identifying a person' }, { ar: 'إغلاق الحساب', en: 'closing the account' }, { ar: 'مشاركة المعلومات', en: 'sharing information' }],
      ans: 1,
      exp: { ar: 'الإشارة (Tag) تعني تحديد شخص في منشور أو صورة أو فيديو.', en: 'A tag identifies a person in a post, photo or video.' },
    },
    {
      type: 'mcq',
      q: { ar: 'عند استخدام معلومة من الإنترنت يجب ........', en: 'When using information from the Internet you must ........' },
      opts: [{ ar: 'تغيير معناها', en: 'change its meaning' }, { ar: 'حذفها', en: 'delete it' }, { ar: 'ذكر مصدرها', en: 'cite its source' }, { ar: 'تلوينها', en: 'colour it' }],
      ans: 2,
      exp: { ar: 'من المهم أن يعرف الآخرون مصدر المعلومة.', en: 'Others must know where the information came from.' },
    },
    {
      type: 'mcq',
      q: { ar: 'قانون حماية البيانات الشخصية يهتم بـ ........', en: 'The Personal Data Protection Law is concerned with ........' },
      opts: [{ ar: 'التنمر', en: 'bullying' }, { ar: 'سرقة المعلومات', en: 'information theft' }, { ar: 'حماية الخصوصية', en: 'protecting privacy' }, { ar: 'نشر الأخبار الكاذبة', en: 'spreading false news' }],
      ans: 2,
      exp: { ar: 'قانون حماية البيانات الشخصية رقم 151 لسنة 2020 يهتم بحماية خصوصية الأفراد.', en: 'Law No. 151 of 2020 protects individuals’ privacy.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أحد التأثيرات الإيجابية للتكنولوجيا ........', en: 'One positive effect of technology is ........' },
      opts: [{ ar: 'إجهاد العين', en: 'eye strain' }, { ar: 'الصداع', en: 'headache' }, { ar: 'الكسل', en: 'laziness' }, { ar: 'الوصول للمعلومات', en: 'reaching information' }],
      ans: 3,
      exp: { ar: 'الوصول إلى كل ما تحتاجه من معلومات أثر إيجابي.', en: 'Reaching all the information you need is a positive effect.' },
    },
    {
      type: 'mcq',
      q: { ar: 'من التأثيرات السلبية لاستخدام التكنولوجيا ........', en: 'A negative effect of using technology is ........' },
      opts: [{ ar: 'الوصول إلى المعلومات', en: 'reaching information' }, { ar: 'تحميل الفيديوهات', en: 'downloading videos' }, { ar: 'إجهاد العين', en: 'eye strain' }, { ar: 'التعلم', en: 'learning' }],
      ans: 2,
      exp: { ar: 'إجهاد العين والصداع من الآثار السلبية للاستخدام المفرط.', en: 'Eye strain and headache are negative effects of excessive use.' },
    },
    {
      type: 'mcq',
      q: { ar: 'قانون مكافحة جرائم ........ يُجرّم اختراق الحسابات.', en: 'The anti-........ crimes law criminalizes hacking accounts.' },
      opts: [{ ar: 'تقنية المعلومات', en: 'information technology' }, { ar: 'المرور', en: 'traffic' }, { ar: 'الصحة', en: 'health' }, { ar: 'التعليم', en: 'education' }],
      ans: 0,
      exp: { ar: 'قانون مكافحة جرائم تقنية المعلومات رقم 175 لسنة 2018.', en: 'The Anti-Cyber and Information Technology Crimes Law No. 175 of 2018.' },
    },
    {
      type: 'tf',
      q: { ar: 'يمكنك الإشارة إلى صديقك على مواقع التواصل الاجتماعي دون أخذ موافقته.', en: 'You may tag your friend on social media without their consent.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: يجب سؤال الأصدقاء وأخذ موافقتهم قبل الإشارة إليهم.', en: 'False: you must ask friends and get their consent before tagging.' },
    },
    {
      type: 'tf',
      q: { ar: 'الإفراط في استخدام الأجهزة الإلكترونية قد يسبب إجهاد العينين وصداعًا في الرأس.', en: 'Excessive use of electronic devices can cause eye strain and headache.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: من الآثار السلبية للاستخدام المفرط.', en: 'True: it is a negative effect of excessive use.' },
    },
    {
      type: 'tf',
      q: { ar: 'ليس من الضروري ذكر مصدر المعلومات عند نشرها على مواقع التواصل الاجتماعي.', en: 'It is not necessary to cite the information source when publishing on social media.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: يجب ذكر مصدر المعلومات دائمًا.', en: 'False: the source must always be cited.' },
    },
    {
      type: 'tf',
      q: { ar: 'يجب أن تكون مسؤولًا عند استخدام أدوات تكنولوجيا المعلومات والاتصالات.', en: 'You must be responsible when using ICT tools.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: كن مسؤولًا واستخدم الأدوات بحكمة وبأخلاق.', en: 'True: be responsible and use tools wisely and ethically.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'أحد الآثار السلبية لاستخدام أدوات تكنولوجيا المعلومات والاتصالات ........', en: 'One negative effect of ICT tools is ........' },
      opts: [{ ar: 'الحصول على المعلومات بسهولة', en: 'getting information easily' }, { ar: 'التواصل مع الأصدقاء في أي مكان', en: 'contacting friends anywhere' }, { ar: 'إجهاد العينين وصداع في الرأس', en: 'eye strain and headache' }, { ar: 'الاطلاع على آخر الأخبار', en: 'following the news' }],
      ans: 2,
      exp: { ar: 'إجهاد العينين وصداع الرأس من الآثار السلبية.', en: 'Eye strain and headache are negative effects.' },
      frequency: 2,
      source: { ar: 'تقييمات الكتاب — الدرس الثاني', en: 'Textbook assessments — Lesson 2' },
    },
    {
      type: 'mcq',
      q: { ar: 'لاستخدام أدوات التكنولوجيا بطريقة صحيحة يجب ........', en: 'To use technology tools correctly you must ........' },
      opts: [{ ar: 'إهمال الصحة', en: 'neglect health' }, { ar: 'عدم أخذ راحة', en: 'never rest' }, { ar: 'أخذ استراحة', en: 'take a break' }, { ar: 'استخدامها لساعات', en: 'use them for hours' }],
      ans: 2,
      exp: { ar: 'اعرف متى تأخذ استراحة.', en: 'Know when to take a break.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الثاني', en: 'Test Yourself — Lesson 2' },
    },
    {
      type: 'tf',
      q: { ar: 'قانون حماية البيانات الشخصية يحمي الشائعات والأخبار الكاذبة.', en: 'The Personal Data Protection Law protects rumours and false news.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: قانون حماية البيانات الشخصية يهتم بحماية الخصوصية؛ ونشر الشائعات تُجرّمه قوانين أخرى.', en: 'False: it protects privacy; spreading rumours is criminalized by other laws.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الثاني', en: 'Test Yourself — Lesson 2' },
    },
  ],
};
