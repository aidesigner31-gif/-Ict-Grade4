import { Lesson } from '../../types/academy';

export const LESSON_04: Lesson = {
  id: 3,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 4,
  title: { ar: 'التكنولوجيا المساعدة', en: 'Assistive Technology' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'نستخدم جميعًا التكنولوجيا لمساعدتنا في حياتنا اليومية، فماذا عن الأشخاص ذوي الاحتياجات الخاصة؟ هل يستخدمون التكنولوجيا أيضًا؟ في هذا الدرس نتعرّف على التكنولوجيا المساعدة وأنواعها.',
    en: 'We all use technology to help us in daily life, but what about people with special needs? Do they use technology too? In this lesson we meet assistive technology and its types.',
  },
  objectives: [
    { ar: 'يشرح تعريف التكنولوجيا المساعدة.', en: 'Explain the definition of assistive technology.' },
    { ar: 'يناقش أهمية التكنولوجيا في حياة الأشخاص ذوي الاحتياجات الخاصة.', en: 'Discuss the importance of technology in the lives of people with special needs.' },
    { ar: 'يقترح وسيلة تكنولوجية يمكنها أن تساهم في تحسين حياة الآخرين.', en: 'Suggest a technological means that can help improve others’ lives.' },
  ],
  summary: {
    ar: 'التكنولوجيا المساعدة نوع خاص من التكنولوجيا يساعد ذوي الاحتياجات الخاصة على أداء المهام التي يجدون صعوبة في القيام بها. من أنواعها: برمجيات تكبير الشاشة التي تكبّر كل ما يظهر على شاشة الكمبيوتر من كلمات وصور وتساعد ضعاف البصر على التفاعل مع الحاسوب؛ وبرمجيات التواصل البديلة التي تساعد من يواجهون صعوبات في النطق واللغة على التواصل، ومن أمثلتها البرامج التي تحوّل النص إلى كلام أو الكلام إلى نص؛ وسماعات الأذن التي تساعد من يعانون صعوبة في السمع ويمكن توصيلها بالهواتف الذكية للإصدارات الحديثة منها؛ والأدوات الرياضية مثل الأطراف الصناعية وأدوات تسلّق الجبال المخصصة لمن فقدوا أحد أطرافهم. التكنولوجيا المساعدة توفّر المساعدة للأفراد في ممارسة الأنشطة اليومية.',
    en: 'Assistive technology is a special kind of technology that helps people with special needs perform tasks they find difficult. Its types include: screen magnifier software, which enlarges everything on the computer screen, words and images, and helps visually impaired people interact with the computer; alternative communication software, which helps people with speech and language difficulties communicate, such as programs that turn text into speech or speech into text; hearing aids, which help people with hearing difficulty and can connect to modern smartphones; and sports equipment such as prosthetic limbs and climbing tools made for people who have lost a limb. Assistive technology helps individuals take part in daily activities.',
  },
  detailedSections: [
    {
      heading: { ar: 'أنواع التكنولوجيا المساعدة', en: 'Types of Assistive Technology' },
      layout: 'grid',
      items: [
        {
          title: { ar: 'برمجيات تكبير الشاشة', en: 'Screen Magnifier Software' },
          description: { ar: 'برامج تقوم بتكبير كل ما يظهر على شاشة الكمبيوتر من كلمات وصور، وتساعد الأشخاص ضعاف البصر على التفاعل مع الحاسوب.', en: 'Programs that enlarge everything shown on the computer screen, words and pictures, helping visually impaired people interact with the computer.' },
          tag: { ar: 'ضعاف البصر', en: 'Visually impaired' },
        },
        {
          title: { ar: 'برمجيات التواصل البديلة', en: 'Alternative Communication Software' },
          description: { ar: 'تساعد الأشخاص الذين يواجهون صعوبات في النطق واللغة على التواصل مع الآخرين، ومن أمثلتها البرامج التي تحوّل النص إلى كلام أو الكلام إلى نص.', en: 'Help people who face speech and language difficulties communicate with others; examples are programs that turn text into speech or speech into text.' },
          tag: { ar: 'صعوبات النطق', en: 'Speech difficulties' },
        },
        {
          title: { ar: 'سماعات الأذن', en: 'Hearing Aids' },
          description: { ar: 'تساعد الأشخاص الذين يواجهون صعوبة في السمع، ويمكن توصيلها بالهواتف الذكية في الإصدارات الحديثة منها.', en: 'Help people who have difficulty hearing; in recent versions they can connect to smartphones.' },
          tag: { ar: 'ضعاف السمع', en: 'Hard of hearing' },
        },
        {
          title: { ar: 'الأدوات الرياضية', en: 'Sports Equipment' },
          description: { ar: 'من أمثلتها الأطراف الصناعية التي تُستخدم في ممارسة الرياضة، وأدوات تسلّق الجبال المخصصة للأشخاص الذين فقدوا أحد أطرافهم، فتساعدهم على ممارسة رياضة التسلّق.', en: 'Examples are prosthetic limbs used in sport and climbing tools made for people who lost a limb, helping them practise climbing.' },
          tag: { ar: 'ذوو صعوبات الحركة', en: 'Mobility needs' },
        },
      ],
    },
    {
      heading: { ar: 'لماذا نحتاج التكنولوجيا المساعدة؟', en: 'Why Do We Need Assistive Technology?' },
      layout: 'list',
      items: [
        {
          title: { ar: 'مساعدة في المهام الصعبة', en: 'Help with difficult tasks' },
          description: { ar: 'تساعد ذوي الاحتياجات الخاصة على أداء المهام التي يجدون صعوبة في القيام بها.', en: 'It helps people with special needs perform tasks they find difficult.' },
        },
        {
          title: { ar: 'استكشاف العالم', en: 'Exploring the world' },
          description: { ar: 'تمكّن الأشخاص ذوي الاحتياجات الخاصة من استكشاف الأماكن حول العالم.', en: 'It enables people with special needs to explore places around the world.' },
        },
        {
          title: { ar: 'المشاركة في الأنشطة اليومية', en: 'Taking part in daily life' },
          description: { ar: 'توفّر المساعدة للأفراد في ممارسة الأنشطة اليومية، مثل الرياضة والتواصل.', en: 'It provides help in daily activities such as sport and communication.' },
        },
      ],
    },
  ],
  terms: [
    { term: { ar: 'التكنولوجيا المساعدة', en: 'Assistive Technology' }, def: { ar: 'نوع خاص من التكنولوجيا يساعد ذوي الاحتياجات الخاصة على أداء المهام التي يجدون صعوبة في القيام بها.', en: 'A special kind of technology that helps people with special needs perform tasks they find difficult.' } },
    { term: { ar: 'برمجيات تكبير الشاشة', en: 'Screen Magnifier Software' }, def: { ar: 'برامج تكبّر الكلمات والصور على شاشة الكمبيوتر وتساعد ضعاف البصر.', en: 'Programs that enlarge words and images on the screen and help visually impaired users.' } },
    { term: { ar: 'برمجيات التواصل البديلة', en: 'Alternative Communication Software' }, def: { ar: 'برامج تساعد من لديهم صعوبات في النطق واللغة، مثل تحويل النص إلى كلام.', en: 'Programs helping people with speech and language difficulties, e.g. text-to-speech.' } },
    { term: { ar: 'سماعات الأذن', en: 'Hearing Aids' }, def: { ar: 'أجهزة تساعد من يعانون صعوبة في السمع، وقد تتصل بالهواتف الذكية.', en: 'Devices helping people with hearing difficulty; they may connect to smartphones.' } },
    { term: { ar: 'الأطراف الصناعية', en: 'Prosthetic Limbs' }, def: { ar: 'أدوات رياضية بديلة تُستخدم في ممارسة الرياضة لمن فقدوا أحد أطرافهم.', en: 'Replacement sports tools used by people who lost a limb.' } },
  ],
  examples: [
    { text: { ar: 'طالب ضعيف البصر يكبّر كلمات الدرس على الشاشة ببرنامج تكبير الشاشة ليقرأها بسهولة.', en: 'A visually impaired student enlarges the lesson text on screen with screen magnifier software to read it easily.' }, enriched: true },
    { text: { ar: 'شخص لا يستطيع النطق يكتب ما يريد في برنامج يحوّل النص إلى كلام ليسمعه الآخرون.', en: 'A person who cannot speak types what they want in a text-to-speech program so others can hear it.' }, enriched: false },
  ],
  mindMap: {
    center: { ar: 'التكنولوجيا المساعدة', en: 'Assistive Technology' },
    branches: [
      {
        title: { ar: 'أنواعها', en: 'Types' },
        color: '#a855f7',
        children: [
          { label: { ar: 'تكبير الشاشة', en: 'Screen magnifier' }, info: { ar: 'لضعاف البصر.', en: 'For visually impaired users.' } },
          { label: { ar: 'التواصل البديلة', en: 'Alternative communication' }, info: { ar: 'لصعوبات النطق واللغة.', en: 'For speech and language difficulties.' } },
          { label: { ar: 'سماعات الأذن', en: 'Hearing aids' }, info: { ar: 'لضعاف السمع.', en: 'For hard-of-hearing users.' } },
          { label: { ar: 'الأدوات الرياضية', en: 'Sports equipment' }, info: { ar: 'أطراف صناعية وأدوات تسلّق.', en: 'Prosthetics and climbing tools.' } },
        ],
      },
      {
        title: { ar: 'لمن؟', en: 'For whom?' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'ذوو الاحتياجات الخاصة', en: 'People with special needs' }, info: { ar: 'من يجدون صعوبة في أداء بعض المهام.', en: 'Those who find some tasks difficult.' } },
        ],
      },
      {
        title: { ar: 'أهميتها', en: 'Why it matters' },
        color: '#22c55e',
        children: [
          { label: { ar: 'الاستقلالية', en: 'Independence' }, info: { ar: 'أداء المهام بأنفسهم.', en: 'Doing tasks by themselves.' } },
          { label: { ar: 'المشاركة', en: 'Participation' }, info: { ar: 'ممارسة الأنشطة اليومية والرياضة.', en: 'Taking part in daily activities and sport.' } },
        ],
      },
    ],
  },
  modelType: 'assistive',
  activityType: 'assistiveMatcher',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'تساعد ........ ضعاف البصر على التفاعل مع شاشة الكمبيوتر وتكبيرها.', en: '........ help visually impaired people interact with the computer screen and enlarge it.' },
      opts: [{ ar: 'أدوات التواصل', en: 'Communication tools' }, { ar: 'سماعات الأذن', en: 'Hearing aids' }, { ar: 'الأدوات الرياضية', en: 'Sports equipment' }, { ar: 'برمجيات تكبير الشاشة', en: 'Screen magnifier software' }],
      ans: 3,
      exp: { ar: 'برمجيات تكبير الشاشة تكبّر الكلمات والصور لضعاف البصر.', en: 'Screen magnifier software enlarges words and images for visually impaired users.' },
    },
    {
      type: 'mcq',
      q: { ar: 'تساعد ........ الأشخاص ضعاف السمع.', en: '........ help people who are hard of hearing.' },
      opts: [{ ar: 'سماعات الأذن', en: 'Hearing aids' }, { ar: 'برمجيات تكبير الشاشة', en: 'Screen magnifier software' }, { ar: 'لوحة المفاتيح', en: 'The keyboard' }, { ar: 'أدوات التواصل', en: 'Communication tools' }],
      ans: 0,
      exp: { ar: 'سماعات الأذن تساعد من يواجهون صعوبة في السمع.', en: 'Hearing aids help people with hearing difficulty.' },
    },
    {
      type: 'mcq',
      q: { ar: 'أحد أمثلة برمجيات التواصل البديلة برنامج ........', en: 'An example of alternative communication software is a program that ........' },
      opts: [{ ar: 'ورد', en: 'Word' }, { ar: 'تحويل النص إلى كلام', en: 'turns text into speech' }, { ar: 'ويندوز', en: 'Windows' }, { ar: 'الإنترنت', en: 'the Internet' }],
      ans: 1,
      exp: { ar: 'من أمثلة برمجيات التواصل البديلة البرامج التي تحوّل النص إلى كلام أو الكلام إلى نص.', en: 'Examples include programs that convert text to speech or speech to text.' },
    },
    {
      type: 'mcq',
      q: { ar: 'تساعد ........ الأشخاص ذوي الاحتياجات الخاصة على الحركة وممارسة الرياضة.', en: '........ help people with special needs move and play sport.' },
      opts: [{ ar: 'سماعات الأذن', en: 'Hearing aids' }, { ar: 'مكبرات الصوت', en: 'Speakers' }, { ar: 'أجهزة برايل', en: 'Braille devices' }, { ar: 'الأطراف الصناعية', en: 'Prosthetic limbs' }],
      ans: 3,
      exp: { ar: 'الأطراف الصناعية أدوات رياضية تساعد من فقدوا أحد أطرافهم.', en: 'Prosthetic limbs are sports tools helping people who lost a limb.' },
    },
    {
      type: 'mcq',
      q: { ar: 'التكنولوجيا ........ تساعد ذوي الاحتياجات الخاصة.', en: '........ technology helps people with special needs.' },
      opts: [{ ar: 'المتأخرة', en: 'Delayed' }, { ar: 'القديمة', en: 'Old' }, { ar: 'غير الرقمية', en: 'Non-digital' }, { ar: 'المساعدة', en: 'Assistive' }],
      ans: 3,
      exp: { ar: 'التكنولوجيا المساعدة نوع خاص من التكنولوجيا لمساعدة ذوي الاحتياجات الخاصة.', en: 'Assistive technology is a special kind of technology for people with special needs.' },
    },
    {
      type: 'tf',
      q: { ar: 'سماعات الأذن من الوسائل المساعدة للأشخاص ضعاف البصر.', en: 'Hearing aids are an assistive tool for visually impaired people.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: سماعات الأذن تساعد ضعاف السمع، أما ضعاف البصر فبرمجيات تكبير الشاشة.', en: 'False: hearing aids help the hard of hearing; screen magnifiers help the visually impaired.' },
    },
    {
      type: 'tf',
      q: { ar: 'تمكّن التكنولوجيا المساعدة الأشخاص ذوي الاحتياجات الخاصة من استكشاف الأماكن حول العالم.', en: 'Assistive technology enables people with special needs to explore places around the world.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: من أهميتها تمكينهم من استكشاف العالم.', en: 'True: one of its benefits is enabling them to explore the world.' },
    },
    {
      type: 'tf',
      q: { ar: 'التكنولوجيا المساعدة مخصّصة للأطفال فقط.', en: 'Assistive technology is only for children.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: هي لكل من يحتاج مساعدة من الأفراد في أنشطتهم اليومية.', en: 'False: it serves anyone who needs help in daily activities.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'تساعد برمجيات ........ ذوي الاحتياجات الخاصة على التواصل الشفهي مع الآخرين.', en: '........ software helps people with special needs communicate orally with others.' },
      opts: [{ ar: 'تكبير الشاشة', en: 'Screen magnifier' }, { ar: 'الرسم الهندسي', en: 'Engineering drawing' }, { ar: 'برايل', en: 'Braille' }, { ar: 'التواصل البديلة', en: 'Alternative communication' }],
      ans: 3,
      exp: { ar: 'برمجيات التواصل البديلة تساعد من يواجهون صعوبات في النطق واللغة.', en: 'Alternative communication software helps people with speech and language difficulties.' },
      frequency: 3,
      source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' },
    },
    {
      type: 'mcq',
      q: { ar: 'سماعات الأذن تُستخدم لمساعدة ضعاف ........', en: 'Hearing aids are used to help people with ........ difficulty.' },
      opts: [{ ar: 'البصر', en: 'sight' }, { ar: 'السمع', en: 'hearing' }, { ar: 'الحركة', en: 'movement' }, { ar: 'الذاكرة', en: 'memory' }],
      ans: 1,
      exp: { ar: 'سماعات الأذن تساعد من يعانون صعوبة في السمع.', en: 'Hearing aids help people who have difficulty hearing.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الرابع', en: 'Test Yourself — Lesson 4' },
    },
    {
      type: 'tf',
      q: { ar: 'برمجيات تكبير الشاشة تمكّن الأشخاص ضعاف السمع من التفاعل مع جهاز الكمبيوتر.', en: 'Screen magnifier software enables hard-of-hearing people to interact with the computer.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: تكبير الشاشة لضعاف البصر، وضعاف السمع تستخدم سماعات الأذن.', en: 'False: screen magnifiers serve the visually impaired; hearing aids serve the hard of hearing.' },
      frequency: 2,
      source: { ar: 'أسئلة الكتاب المدرسي — الدرس الرابع', en: 'Textbook Questions — Lesson 4' },
    },
  ],
};
