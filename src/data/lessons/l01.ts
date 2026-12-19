import { Lesson } from '../../types/academy';

export const LESSON_01: Lesson = {
  id: 0,
  unit: 1,
  unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
  num: 1,
  title: { ar: 'أدوات الاستكشافات العلمية', en: 'Scientific Discovery Tools' },
  heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
  intro: {
    ar: 'هل فكّرت يومًا في الأدوات التي يستخدمها العلماء في الاستكشافات العلمية؟ في هذا الدرس نتعرّف على أدوات تكنولوجية تعمل فوق سطح الأرض وتحته، وتساعد العلماء على رؤية ما لا تراه العين.',
    en: 'Have you ever thought about the tools scientists use in scientific discoveries? In this lesson we meet technology that works above and below the ground and helps scientists see what the eye cannot.',
  },
  objectives: [
    { ar: 'يتعرّف على بعض الأدوات التكنولوجية المستخدمة في الاستكشافات العلمية.', en: 'Identify some technological tools used in scientific discoveries.' },
    { ar: 'يشرح المفاهيم المتعلقة بالتكنولوجيا.', en: 'Explain the concepts related to technology.' },
    { ar: 'يصف كيف يمكن استخدام التكنولوجيا في عمليات الاكتشافات العلمية.', en: 'Describe how technology can be used in scientific discovery processes.' },
  ],
  summary: {
    ar: 'تساعد أدوات التكنولوجيا العلماء على استكشاف ما فوق سطح الأرض وما تحته. فوق السطح: الأقمار الصناعية التي تلتقط الصور من الفضاء، والطائرات بدون طيار (الدرون) التي تصوّر الأماكن من أعلى، ونظام تحديد المواقع العالمي (GPS) الذي يعتمد على الأقمار الصناعية لتحديد الأماكن والوصول إليها. تحت السطح: الرادار المخترق للأرض للكشف عن الأجسام المدفونة، ومقياس المغناطيسية الذي يقيس المجال المغناطيسي ويُستخدم للعثور على المعادن، وجهاز Rover C4 الذي ينشئ صورًا ثلاثية الأبعاد للمنطقة التي يمسحها ويحدّد مواقع الأهداف وعمقها.',
    en: 'Technology tools help scientists explore above and below the ground. Above the surface: satellites that capture images from space, drones that photograph places from above, and the Global Positioning System (GPS), which relies on satellites to locate places and guide us to them. Below the surface: ground-penetrating radar that detects buried objects, the magnetometer that measures the magnetic field and is used to find metals, and the Rover C4 device that creates 3D images of the scanned area and shows where targets probably lie and how deep they are.',
  },
  detailedSections: [
    {
      heading: { ar: 'أدوات تُستخدم للبحث فوق سطح الأرض', en: 'Tools Used to Search Above the Ground' },
      layout: 'grid',
      items: [
        {
          title: { ar: 'الأقمار الصناعية', en: 'Satellites' },
          description: { ar: 'أجهزة تدور حول الأرض وتلتقط صورًا للمكان من الفضاء، ويعتمد عليها نظام تحديد المواقع العالمي (GPS) في تحديد الأماكن.', en: 'Devices orbiting the Earth that capture images of places from space; GPS relies on them to locate positions.' },
          tag: { ar: 'صور من الفضاء', en: 'Images from space' },
        },
        {
          title: { ar: 'الطائرات بدون طيار (الدرون)', en: 'Drones' },
          description: { ar: 'طائرات صغيرة تُوجَّه عن بُعد وتصوّر الأماكن من أعلى، فتساعد العلماء على الحصول على الصور.', en: 'Small remotely controlled aircraft that photograph places from above, helping scientists obtain images.' },
          tag: { ar: 'تصوير من أعلى', en: 'Aerial imaging' },
        },
        {
          title: { ar: 'نظام تحديد المواقع العالمي (GPS)', en: 'Global Positioning System (GPS)' },
          description: { ar: 'نظام يمكّن العلماء من البحث عن موقع لغرض ما، ويُستخدم للوصول إلى الأماكن التي تريد الذهاب إليها من خلال اتصاله بالأقمار الصناعية.', en: 'A system that lets scientists search for a location for a purpose, and guides you to places you want to reach through its connection with satellites.' },
          tag: { ar: 'تحديد الأماكن', en: 'Locating places' },
          points: [
            { ar: 'يعتمد على الأقمار الصناعية في تحديد الأماكن والمواقع.', en: 'Relies on satellites to determine places and positions.' },
            { ar: 'يستخدمه السائح للوصول إلى الأماكن التي يريدها.', en: 'Tourists use it to reach the places they want.' },
          ],
        },
      ],
    },
    {
      heading: { ar: 'أدوات تُستخدم للبحث تحت سطح الأرض', en: 'Tools Used to Search Below the Ground' },
      layout: 'grid',
      items: [
        {
          title: { ar: 'الرادار المخترق للأرض', en: 'Ground-Penetrating Radar' },
          description: { ar: 'جهاز يستخدمه المستكشفون للبحث عن الأجسام المدفونة تحت سطح الأرض، مثل المعادن والآثار والكنوز.', en: 'A device explorers use to search for objects buried under the ground, such as metals, antiquities and treasures.' },
          tag: { ar: 'كشف المدفون', en: 'Detects buried objects' },
        },
        {
          title: { ar: 'مقياس المغناطيسية', en: 'Magnetometer' },
          description: { ar: 'جهاز يقيس المجال المغناطيسي، ويمكن استخدامه للعثور على المعادن في باطن الأرض.', en: 'A device that measures the magnetic field and can be used to find metals beneath the ground.' },
          tag: { ar: 'البحث عن المعادن', en: 'Finds metals' },
          points: [
            { ar: 'يُستخدم للكشف عن العملات المعدنية في باطن الأرض.', en: 'Used to detect metal coins beneath the ground.' },
            { ar: 'يعتمد على قياس المجال المغناطيسي.', en: 'Works by measuring the magnetic field.' },
          ],
        },
        {
          title: { ar: 'جهاز Rover C4', en: 'Rover C4 Device' },
          description: { ar: 'جهاز يُستخدم للكشف عن الأجسام والمعادن المدفونة تحت سطح الأرض، ويتميّز بقدرته على إنشاء صور ثلاثية الأبعاد للمنطقة التي تم مسحها، مما يسمح للمستخدمين بتحديد مواقع الأهداف المحتملة وعمقها.', en: 'A device used to detect buried objects and metals. It creates 3D images of the scanned area, letting users determine where targets probably lie and how deep they are.' },
          tag: { ar: 'صور ثلاثية الأبعاد', en: '3D imaging' },
        },
      ],
    },
    {
      heading: { ar: 'كيف يستخدم المستكشف هذه الأدوات؟', en: 'How an Explorer Uses These Tools' },
      layout: 'steps',
      items: [
        {
          title: { ar: 'تحديد الموقع', en: 'Locate the site' },
          description: { ar: 'يستخدم المستكشف نظام تحديد المواقع (GPS) للوصول إلى المنطقة الأثرية.', en: 'The explorer uses GPS to reach the archaeological area.' },
        },
        {
          title: { ar: 'التصوير من أعلى', en: 'Shoot from above' },
          description: { ar: 'يصوّر المكان بالطائرة بدون طيار للحصول على صور واضحة من أعلى.', en: 'He photographs the site with a drone to get clear images from above.' },
        },
        {
          title: { ar: 'المسح تحت السطح', en: 'Scan below the surface' },
          description: { ar: 'يمسح الأرض بالرادار المخترق للأرض للكشف عن الأجسام المدفونة.', en: 'He scans the ground with ground-penetrating radar to detect buried objects.' },
        },
        {
          title: { ar: 'الكشف عن المعادن', en: 'Detect metals' },
          description: { ar: 'يستخدم مقياس المغناطيسية للعثور على العملات المعدنية والمعادن.', en: 'He uses the magnetometer to find coins and metals.' },
        },
        {
          title: { ar: 'صورة ثلاثية الأبعاد', en: 'A 3D picture' },
          description: { ar: 'ينشئ جهاز Rover C4 صورة ثلاثية الأبعاد للمنطقة ويحدّد مواقع الأهداف وعمقها.', en: 'The Rover C4 builds a 3D image of the area and shows where the targets are and how deep.' },
        },
      ],
    },
  ],
  terms: [
    { term: { ar: 'الأقمار الصناعية', en: 'Satellites' }, def: { ar: 'أجهزة تدور حول الأرض وتُستخدم في التقاط الصور وتحديد الأماكن.', en: 'Devices orbiting the Earth, used for imaging and locating places.' } },
    { term: { ar: 'الطائرات بدون طيار (الدرون)', en: 'Drones' }, def: { ar: 'طائرات تُوجَّه عن بُعد وتُستخدم في تصوير الأماكن من أعلى.', en: 'Remotely controlled aircraft used to photograph places from above.' } },
    { term: { ar: 'نظام تحديد المواقع العالمي (GPS)', en: 'GPS' }, def: { ar: 'نظام يعتمد على الأقمار الصناعية لتحديد الأماكن والمواقع والوصول إليها.', en: 'A satellite-based system for finding and reaching places.' } },
    { term: { ar: 'الرادار المخترق للأرض', en: 'Ground-Penetrating Radar' }, def: { ar: 'جهاز يكشف الأجسام المدفونة تحت سطح الأرض.', en: 'A device that detects objects buried below the ground.' } },
    { term: { ar: 'مقياس المغناطيسية', en: 'Magnetometer' }, def: { ar: 'جهاز يقيس المجال المغناطيسي ويُستخدم للعثور على المعادن في باطن الأرض.', en: 'A device that measures the magnetic field and is used to find metals underground.' } },
    { term: { ar: 'جهاز Rover C4', en: 'Rover C4' }, def: { ar: 'جهاز يكشف الأجسام المدفونة وينشئ صورًا ثلاثية الأبعاد للمنطقة الممسوحة.', en: 'A device that detects buried objects and creates 3D images of the scanned area.' } },
  ],
  examples: [
    { text: { ar: 'تستخدم الأقمار الصناعية والطائرات بدون طيار للحصول على الصور، فترى صورة منطقة الأهرامات من أعلى.', en: 'Satellites and drones are used to obtain images, showing the Pyramids area from above.' }, enriched: true },
    { text: { ar: 'يستطيع المستكشف تمثيل منطقة الآثار بطريقة ثلاثية الأبعاد باستخدام جهاز Rover C4.', en: 'An explorer can represent an archaeological area in 3D using the Rover C4 device.' }, enriched: true },
  ],
  mindMap: {
    center: { ar: 'أدوات الاستكشافات العلمية', en: 'Scientific Discovery Tools' },
    branches: [
      {
        title: { ar: 'فوق سطح الأرض', en: 'Above the ground' },
        color: '#3b82f6',
        children: [
          { label: { ar: 'الأقمار الصناعية', en: 'Satellites' }, info: { ar: 'تصوير الأماكن من الفضاء.', en: 'Image places from space.' } },
          { label: { ar: 'الطائرات بدون طيار', en: 'Drones' }, info: { ar: 'تصوير الأماكن من أعلى.', en: 'Photograph places from above.' } },
          { label: { ar: 'GPS', en: 'GPS' }, info: { ar: 'تحديد الأماكن بالاعتماد على الأقمار الصناعية.', en: 'Locate places using satellites.' } },
        ],
      },
      {
        title: { ar: 'تحت سطح الأرض', en: 'Below the ground' },
        color: '#22c55e',
        children: [
          { label: { ar: 'الرادار المخترق للأرض', en: 'Ground-Penetrating Radar' }, info: { ar: 'كشف الأجسام المدفونة.', en: 'Detects buried objects.' } },
          { label: { ar: 'مقياس المغناطيسية', en: 'Magnetometer' }, info: { ar: 'قياس المجال المغناطيسي والعثور على المعادن.', en: 'Measures the magnetic field and finds metals.' } },
          { label: { ar: 'Rover C4', en: 'Rover C4' }, info: { ar: 'صور ثلاثية الأبعاد للمنطقة الممسوحة.', en: '3D images of the scanned area.' } },
        ],
      },
      {
        title: { ar: 'لماذا نستخدمها؟', en: 'Why we use them' },
        color: '#f59e0b',
        children: [
          { label: { ar: 'الحصول على الصور', en: 'Getting images' }, info: { ar: 'رؤية الأماكن من الفضاء ومن أعلى.', en: 'See places from space and from above.' } },
          { label: { ar: 'اكتشاف المعادن والآثار', en: 'Finding metals and antiquities' }, info: { ar: 'البحث تحت سطح الأرض.', en: 'Searching beneath the surface.' } },
        ],
      },
    ],
  },
  modelType: 'network',
  activityType: 'techClassifier',
  quiz: [
    {
      type: 'mcq',
      q: { ar: 'يُستخدم مقياس المغناطيسية للكشف عن ........ في باطن الأرض.', en: 'The magnetometer is used to detect ........ beneath the ground.' },
      opts: [{ ar: 'العملات المعدنية', en: 'Metal coins' }, { ar: 'البلاستيك', en: 'Plastic' }, { ar: 'العملات الورقية', en: 'Paper money' }, { ar: 'الألوان', en: 'Colours' }],
      ans: 0,
      exp: { ar: 'مقياس المغناطيسية يقيس المجال المغناطيسي فيكتشف المعادن مثل العملات المعدنية.', en: 'The magnetometer measures the magnetic field, so it detects metals such as coins.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يمكن للعلماء الحصول على الصور باستخدام ........', en: 'Scientists can obtain images using ........' },
      opts: [{ ar: 'نظام تحديد المواقع (GPS)', en: 'GPS' }, { ar: 'طائرات بدون طيار', en: 'Drones' }, { ar: 'الرادار المخترق للأرض', en: 'Ground-penetrating radar' }, { ar: 'مقياس المغناطيسية', en: 'Magnetometer' }],
      ans: 1,
      exp: { ar: 'الطائرات بدون طيار تصوّر الأماكن من أعلى، وكذلك الأقمار الصناعية من الفضاء.', en: 'Drones photograph places from above, just as satellites do from space.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يعتمد جهاز مقياس المغناطيسية على ........ للكشف عن المعادن تحت الأرض.', en: 'The magnetometer relies on ........ to detect metals underground.' },
      opts: [{ ar: 'الرادار', en: 'Radar' }, { ar: 'قياس المجال المغناطيسي', en: 'Measuring the magnetic field' }, { ar: 'الأقمار الصناعية', en: 'Satellites' }, { ar: 'طائرات بدون طيار', en: 'Drones' }],
      ans: 1,
      exp: { ar: 'مقياس المغناطيسية جهاز يقيس المجال المغناطيسي.', en: 'A magnetometer is a device that measures the magnetic field.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يمكنك استخدام ........ لتحديد أماكن الأجسام تحت الأرض وإنشاء صور ثلاثية الأبعاد.', en: 'You can use ........ to locate objects underground and create 3D images.' },
      opts: [{ ar: 'الطائرات', en: 'Aircraft' }, { ar: 'الصور الفوتوغرافية', en: 'Photographs' }, { ar: 'نظام تحديد المواقع العالمي', en: 'GPS' }, { ar: 'جهاز Rover C4', en: 'The Rover C4 device' }],
      ans: 3,
      exp: { ar: 'جهاز Rover C4 ينشئ صورًا ثلاثية الأبعاد ويحدّد مواقع الأهداف وعمقها.', en: 'The Rover C4 creates 3D images and shows target locations and depths.' },
    },
    {
      type: 'mcq',
      q: { ar: 'يعتمد نظام تحديد المواقع العالمي (GPS) على ........ لتحديد الأماكن والمواقع.', en: 'GPS relies on ........ to determine places and positions.' },
      opts: [{ ar: 'قياس المجال المغناطيسي', en: 'Measuring the magnetic field' }, { ar: 'الأقمار الصناعية', en: 'Satellites' }, { ar: 'الرادار المخترق للأرض', en: 'Ground-penetrating radar' }, { ar: 'طائرات بدون طيار', en: 'Drones' }],
      ans: 1,
      exp: { ar: 'نظام GPS يتصل بالأقمار الصناعية لتحديد الأماكن.', en: 'GPS connects to satellites to determine places.' },
    },
    {
      type: 'tf',
      q: { ar: 'تساعد التكنولوجيا العلماء على الاستكشافات العلمية.', en: 'Technology helps scientists in scientific discoveries.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: أدوات التكنولوجيا تساعد العلماء على البحث فوق سطح الأرض وتحته.', en: 'True: technology tools help scientists search above and below the ground.' },
    },
    {
      type: 'tf',
      q: { ar: 'يُستخدم الرادار المخترق للأرض لاكتشاف الأجسام المدفونة تحت سطح الأرض.', en: 'Ground-penetrating radar is used to discover objects buried under the ground.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: الرادار المخترق للأرض يكشف المدفون من معادن وآثار.', en: 'True: it detects buried metals and antiquities.' },
    },
    {
      type: 'tf',
      q: { ar: 'يعتمد السائح في السفر على جهاز الرادار المخترق للأرض لتحديد الأماكن المختلفة.', en: 'A tourist relies on ground-penetrating radar to find different places while travelling.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 1,
      exp: { ar: 'خطأ: السائح يستخدم نظام تحديد المواقع (GPS) لتحديد الأماكن.', en: 'False: a tourist uses GPS to find places.' },
    },
  ],
  frequentQuestions: [
    {
      type: 'mcq',
      q: { ar: 'يُستخدم جهاز ........ في الكشف عن العملات المعدنية في باطن الأرض.', en: 'The ........ device is used to detect metal coins beneath the ground.' },
      opts: [{ ar: 'طائرات بدون طيار', en: 'Drones' }, { ar: 'نظام تحديد المواقع', en: 'GPS' }, { ar: 'الأقمار الصناعية', en: 'Satellites' }, { ar: 'Rover C4', en: 'Rover C4' }],
      ans: 3,
      exp: { ar: 'جهاز Rover C4 يكشف الأجسام والمعادن المدفونة تحت سطح الأرض.', en: 'The Rover C4 detects objects and metals buried under the ground.' },
      frequency: 3,
      source: { ar: 'أسئلة الكتاب المدرسي — الدرس الأول', en: 'Textbook Questions — Lesson 1' },
    },
    {
      type: 'mcq',
      q: { ar: 'اعتمد علماء الآثار على ........ للبحث عن المعادن تحت الأرض.', en: 'Archaeologists relied on ........ to search for metals underground.' },
      opts: [{ ar: 'الصور الفوتوغرافية', en: 'Photographs' }, { ar: 'الطائرات', en: 'Aircraft' }, { ar: 'نظام تحديد المواقع', en: 'GPS' }, { ar: 'مقياس المغناطيسية', en: 'Magnetometer' }],
      ans: 3,
      exp: { ar: 'مقياس المغناطيسية يقيس المجال المغناطيسي فيكشف المعادن تحت الأرض.', en: 'The magnetometer measures the magnetic field and detects metals underground.' },
      frequency: 2,
      source: { ar: 'أسئلة الكتاب المدرسي — الدرس الأول', en: 'Textbook Questions — Lesson 1' },
    },
    {
      type: 'mcq',
      q: { ar: 'يستطيع المستكشف الوصول إلى منطقة الأهرامات باستخدام ........', en: 'An explorer can reach the Pyramids area using ........' },
      opts: [{ ar: 'نظام تحديد المواقع (GPS)', en: 'GPS' }, { ar: 'الرادار المخترق للأرض', en: 'Ground-penetrating radar' }, { ar: 'مقياس المغناطيسية', en: 'Magnetometer' }, { ar: 'الطابعة', en: 'A printer' }],
      ans: 0,
      exp: { ar: 'GPS يحدّد الأماكن ويرشد المستخدم إلى المكان الذي يريده.', en: 'GPS locates places and guides the user to the place they want.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' },
    },
    {
      type: 'tf',
      q: { ar: 'يعمل مقياس المغناطيسية على قياس المجال المغناطيسي للأرض.', en: 'A magnetometer measures the Earth’s magnetic field.' },
      opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
      ans: 0,
      exp: { ar: 'صح: وظيفته قياس المجال المغناطيسي.', en: 'True: its job is measuring the magnetic field.' },
      frequency: 2,
      source: { ar: 'اختر نفسك — الدرس الأول', en: 'Test Yourself — Lesson 1' },
    },
  ],
};
