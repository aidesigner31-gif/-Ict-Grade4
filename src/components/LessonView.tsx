import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Flame,
  Gamepad2,
  HelpCircle,
  Lightbulb,
  Network,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import {
  Language,
  Lesson,
  LessonProgress,
} from '../types/academy';
import { UI_COPY, t } from '../data/translations';
import { displayOrder, nextOptionOrders, nextOrder } from '../utils/shuffle';
import { LessonAudioPlayer } from './LessonAudioPlayer';
import { lessonAudioSrc } from '../data/lessonAudio';
import { getLessonCompletionPct } from '../utils/storage';
import { Lesson3DModel } from './Lesson3DModel';
import { MindMapView } from './MindMapView';

type LessonTab = 'learn' | 'map' | 'frequent' | 'quiz';

interface LessonViewProps {
  lang: Language;
  lessons: Lesson[];
  currentLessonId: number;
  lessonProgress: Record<number, LessonProgress>;
  onSelectLesson: (id: number) => void;
  onMarkPart: (lessonId: number, part: keyof LessonProgress) => void;
  onReward: (stars: number, xp: number) => void;
  onPlayLessonGame: (lessonId: number) => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

interface LabChallengeItem {
  prompt: { ar: string; en: string };
  options: { label: { ar: string; en: string }; ok: boolean; note: { ar: string; en: string } }[];
}

const DEFAULT_HTML_SNIPPET = `<!doctype html>
<html>
  <body style="font-family: sans-serif; padding: 14px; background: #fef7ff; color: #2e1a28;">
    <h1 style="color: #c2207f; margin: 0 0 8px;">My Tech Page</h1>
    <p>HTML uses <strong>tags</strong> to organize <i>content</i> cleanly.</p>
  </body>
</html>`;

const LAB_SCENARIOS: Record<string, { title: { ar: string; en: string }; steps: LabChallengeItem[] }> = {
  techClassifier: {
    title: { ar: 'مختبر أدوات الاستكشاف العلمي', en: 'Scientific Exploration Tools Lab' },
    steps: [
      {
        prompt: {
          ar: 'أداة تحدد مكانك وتوصلك إلى الأماكن التي تريد الذهاب إليها بالاتصال بالأقمار الصناعية:',
          en: 'A tool that locates you and guides you to places by connecting to satellites:',
        },
        options: [
          { label: { ar: 'نظام تحديد المواقع (GPS)', en: 'GPS' }, ok: true, note: { ar: 'صحيح! GPS يتصل بالأقمار الصناعية لتحديد الأماكن.', en: 'Correct! GPS uses satellites to locate places.' } },
          { label: { ar: 'مكبر الصوت', en: 'Speaker' }, ok: false, note: { ar: 'مكبر الصوت لإخراج الأصوات فقط.', en: 'A speaker only outputs sound.' } },
        ],
      },
      {
        prompt: {
          ar: 'طائرة صغيرة تطير من دون طيار وتُستخدم لتصوير الأماكن من أعلى:',
          en: 'A small aircraft that flies without a pilot and photographs places from above:',
        },
        options: [
          { label: { ar: 'الطائرة من دون طيار', en: 'Drone' }, ok: true, note: { ar: 'أحسنت! الطائرات من دون طيار من أدوات الاستكشاف.', en: 'Well done! Drones are exploration tools.' } },
          { label: { ar: 'الطابعة', en: 'Printer' }, ok: false, note: { ar: 'الطابعة تُخرج ما على الجهاز على الورق.', en: 'A printer outputs onto paper.' } },
        ],
      },
      {
        prompt: {
          ar: 'جهاز يكشف الأجسام والمعادن المدفونة تحت الأرض ويُنشئ صورًا ثلاثية الأبعاد للمنطقة الممسوحة:',
          en: 'A device that detects buried objects and metals and creates 3D images of the scanned area:',
        },
        options: [
          { label: { ar: 'جهاز Rover C4', en: 'Rover C4' }, ok: true, note: { ar: 'ممتاز! Rover C4 يتميز بإنشاء صور ثلاثية الأبعاد.', en: 'Great! Rover C4 creates 3D images.' } },
          { label: { ar: 'الفأرة', en: 'Mouse' }, ok: false, note: { ar: 'الفأرة أداة إدخال ولا تكشف المعادن.', en: 'A mouse is an input device and cannot detect metals.' } },
        ],
      },
    ],
  },
  hardwareSorter: {
    title: { ar: 'مختبر فرز أجهزة الحاسب', en: 'Computer Devices Sorter Lab' },
    steps: [
      {
        prompt: { ar: 'أي مما يلي يُعد من أجهزة الإدخال؟', en: 'Which of these is an input device?' },
        options: [
          { label: { ar: 'الكاميرا', en: 'Camera' }, ok: true, note: { ar: 'صحيح! الكاميرا تُدخل الصور إلى الكمبيوتر.', en: 'Correct! The camera enters pictures.' } },
          { label: { ar: 'الطابعة', en: 'Printer' }, ok: false, note: { ar: 'الطابعة من أجهزة الإخراج.', en: 'The printer is an output device.' } },
        ],
      },
      {
        prompt: { ar: 'أي مما يلي يُعد من أجهزة الإخراج؟', en: 'Which of these is an output device?' },
        options: [
          { label: { ar: 'مكبرات الصوت', en: 'Speakers' }, ok: true, note: { ar: 'صحيح! مكبرات الصوت تُخرج الأصوات.', en: 'Correct! Speakers output sound.' } },
          { label: { ar: 'لوحة المفاتيح', en: 'Keyboard' }, ok: false, note: { ar: 'لوحة المفاتيح من أجهزة الإدخال.', en: 'The keyboard is an input device.' } },
        ],
      },
      {
        prompt: { ar: 'ما أهم جزء في نظام الحاسب الآلي؟', en: 'What is the most important part of the computer system?' },
        options: [
          { label: { ar: 'المستخدم (User)', en: 'The user' }, ok: true, note: { ar: 'أحسنت! أهم جزء في نظام الحاسب الآلي هو المستخدم.', en: 'Well done! The user is the most important part.' } },
          { label: { ar: 'الطابعة', en: 'The printer' }, ok: false, note: { ar: 'الطابعة جهاز إخراج، وليست أهم جزء في النظام.', en: 'A printer is an output device, not the key part.' } },
        ],
      },
    ],
  },
  osSelector: {
    title: { ar: 'مختبر أنظمة التشغيل والبرامج', en: 'Operating Systems & Programs Lab' },
    steps: [
      {
        prompt: { ar: 'البرنامج المسؤول عن تشغيل الكمبيوتر وإدارة برامجه:', en: 'The program responsible for running the computer and managing its programs:' },
        options: [
          { label: { ar: 'نظام التشغيل Windows', en: 'Windows operating system' }, ok: true, note: { ar: 'صحيح! Windows من أشهر أنظمة التشغيل.', en: 'Correct! Windows is a famous operating system.' } },
          { label: { ar: 'برنامج Word', en: 'Word' }, ok: false, note: { ar: 'Word برنامج معالجة نصوص يعمل فوق نظام التشغيل.', en: 'Word is a word processor running on the OS.' } },
        ],
      },
      {
        prompt: { ar: 'البرنامج الذي يُستخدم في كتابة التقارير المدرسية وتنسيق النصوص:', en: 'The program used to write school reports and format text:' },
        options: [
          { label: { ar: 'برنامج معالج الكلمات (Word)', en: 'Word processor (Word)' }, ok: true, note: { ar: 'ممتاز! Word من برامج معالجة النصوص.', en: 'Great! Word is a word-processing program.' } },
          { label: { ar: 'نظام التشغيل', en: 'The operating system' }, ok: false, note: { ar: 'نظام التشغيل يدير الجهاز ولا يكتب التقارير.', en: 'The OS manages the device; it does not write reports.' } },
        ],
      },
      {
        prompt: { ar: 'البرنامج الذي يُستخدم في إعداد العروض التقديمية وإضافة المؤثرات:', en: 'The program used to build presentations and add effects:' },
        options: [
          { label: { ar: 'برنامج PowerPoint', en: 'PowerPoint' }, ok: true, note: { ar: 'صحيح! PowerPoint للعروض التقديمية.', en: 'Correct! PowerPoint is for presentations.' } },
          { label: { ar: 'برنامج Excel', en: 'Excel' }, ok: false, note: { ar: 'Excel للجداول الحسابية والرسوم البيانية.', en: 'Excel is for spreadsheets and charts.' } },
        ],
      },
    ],
  },
  assistiveMatcher: {
    title: { ar: 'مختبر التكنولوجيا المساعدة', en: 'Assistive Technology Lab' },
    steps: [
      {
        prompt: { ar: 'أي أداة تسمح للمكفوفين باستخدام جهاز الكمبيوتر؟', en: 'Which device lets blind people use a computer?' },
        options: [
          { label: { ar: 'جهاز برايل', en: 'Braille device' }, ok: true, note: { ar: 'صحيح! جهاز برايل من أجهزة الإخراج للمكفوفين.', en: 'Correct! The Braille device is an output device for blind users.' } },
          { label: { ar: 'مكبرات الصوت فقط', en: 'Speakers alone' }, ok: false, note: { ar: 'مكبرات الصوت تُخرج صوتًا، لكن برايل هو الوسيلة المخصصة للمكفوفين.', en: 'Speakers output sound; Braille is the dedicated tool for blind users.' } },
        ],
      },
      {
        prompt: { ar: 'الجهاز الذي يساعد "غير الناطقين" من ذوي الاحتياجات الخاصة على استخدام الحاسب:', en: 'The device that helps non-speaking people with special needs use a computer:' },
        options: [
          { label: { ar: 'مركّب الكلام', en: 'Speech synthesizer' }, ok: true, note: { ar: 'أحسنت! مركّب الكلام يساعد غير الناطقين.', en: 'Well done! The speech synthesizer helps non-speaking users.' } },
          { label: { ar: 'الطابعة', en: 'Printer' }, ok: false, note: { ar: 'الطابعة تطبع على الورق ولا تنطق الكلام.', en: 'A printer prints on paper; it does not speak.' } },
        ],
      },
      {
        prompt: { ar: 'برامج تكبّر ما يظهر على الشاشة كالكلمات والصور لمساعدة:', en: 'Programs that enlarge words and images on the screen help:' },
        options: [
          { label: { ar: 'ضعاف البصر', en: 'People with weak vision' }, ok: true, note: { ar: 'صحيح! برمجيات تكبير الشاشة تساعد ضعاف البصر.', en: 'Correct! Screen magnifiers help people with weak vision.' } },
          { label: { ar: 'ضعاف السمع', en: 'People with weak hearing' }, ok: false, note: { ar: 'ضعاف السمع تساعدهم سماعات الأذن.', en: 'People with weak hearing are helped by earphones.' } },
        ],
      },
    ],
  },
  searchLab: {
    title: { ar: 'مختبر حل المشكلات التكنولوجية', en: 'Tech Problems Lab' },
    steps: [
      {
        prompt: { ar: 'توقفت الشاشة عن عرض المعلومات ولا تستجيب، ما الحل المناسب؟', en: 'The screen froze and does not respond. What is the right fix?' },
        options: [
          { label: { ar: 'الضغط على Alt + Ctrl + Del ثم إعادة التشغيل', en: 'Press Alt + Ctrl + Del, then restart' }, ok: true, note: { ar: 'صحيح! هذا حل مشكلة تجمد الشاشة.', en: 'Correct! That fixes a frozen screen.' } },
          { label: { ar: 'شراء شاشة جديدة فورًا', en: 'Buy a new screen at once' }, ok: false, note: { ar: 'جرّب الحلول البسيطة قبل استبدال الجهاز.', en: 'Try simple fixes before replacing hardware.' } },
        ],
      },
      {
        prompt: { ar: 'مؤشر الفأرة لا يتحرك على الشاشة، ما أول ما تفعله؟', en: 'The mouse pointer does not move. What do you check first?' },
        options: [
          { label: { ar: 'التأكد من توصيل كابل الفأرة ثم استبدالها بأخرى', en: 'Check the mouse cable, then swap in another mouse' }, ok: true, note: { ar: 'صحيح! التأكد من التوصيل أولًا.', en: 'Correct! Check the connection first.' } },
          { label: { ar: 'حذف جميع ملفات الجهاز', en: 'Delete all the device files' }, ok: false, note: { ar: 'لا تحذف ملفاتك؛ المشكلة في التوصيل أو الفأرة.', en: 'Never delete files for this; the fault is the connection or the mouse.' } },
        ],
      },
      {
        prompt: { ar: 'تطبيق لا يفتح على جهازك، ما الإجراء الصحيح؟', en: 'An app will not open. What is the right step?' },
        options: [
          { label: { ar: 'إعادة تشغيل الجهاز ثم تحديث التطبيق', en: 'Restart the device, then update the app' }, ok: true, note: { ar: 'أحسنت! من حلول المشكلة إعادة التشغيل والتحديث.', en: 'Well done! Restarting and updating are the fixes.' } },
          { label: { ar: 'تجاهل المشكلة وعدم استخدام الجهاز', en: 'Ignore it and stop using the device' }, ok: false, note: { ar: 'جرّب حلول الكتاب: إعادة التشغيل ثم التحديث.', en: 'Try the book fixes: restart, then update.' } },
        ],
      },
    ],
  },
  stockSim: {
    title: { ar: 'مختبر جمع البيانات وتحليلها', en: 'Data Collection & Analysis Lab' },
    steps: [
      {
        prompt: { ar: 'أي مما يلي يُعد من مصادر جمع البيانات؟', en: 'Which of these is a source of data collection?' },
        options: [
          { label: { ar: 'استبيان (استطلاع رأي)', en: 'A survey' }, ok: true, note: { ar: 'صحيح! الاستبيانات والسجلات والتجارب من مصادر جمع البيانات.', en: 'Correct! Surveys, records and experiments are data sources.' } },
          { label: { ar: 'لعبة إلكترونية', en: 'An electronic game' }, ok: false, note: { ar: 'اللعبة للتسلية وليست مصدر بيانات.', en: 'A game is entertainment, not a data source.' } },
        ],
      },
      {
        prompt: { ar: 'بعد أن تجمع البيانات، ما الخطوة التالية؟', en: 'After collecting data, what comes next?' },
        options: [
          { label: { ar: 'تحليل البيانات وتفسير معناها', en: 'Analyse the data and explain its meaning' }, ok: true, note: { ar: 'ممتاز! تحليل البيانات هو مراجعة النتائج وتفسير معناها.', en: 'Great! Analysis reviews the results and explains them.' } },
          { label: { ar: 'حذف البيانات', en: 'Delete the data' }, ok: false, note: { ar: 'لا تحذف البيانات؛ حلّلها ثم مثّلها.', en: 'Do not delete it; analyse it, then represent it.' } },
        ],
      },
      {
        prompt: { ar: 'أفضل برنامج لتمثيل البيانات بالرسوم البيانية:', en: 'The best program for representing data in charts:' },
        options: [
          { label: { ar: 'برنامج Excel', en: 'Excel' }, ok: true, note: { ar: 'صحيح! Excel يمثّل البيانات بالرسوم البيانية.', en: 'Correct! Excel represents data in charts.' } },
          { label: { ar: 'برنامج Word', en: 'Word' }, ok: false, note: { ar: 'Word لمعالجة النصوص، وExcel للجداول والرسوم.', en: 'Word is for text; Excel is for sheets and charts.' } },
        ],
      },
    ],
  },
  phishHunt: {
    title: { ar: 'مختبر الحماية من مخاطر الإنترنت', en: 'Internet Safety Lab' },
    steps: [
      {
        prompt: { ar: 'وصلتك رسالة من عنوان بريد إلكتروني غير معروف تطلب كلمة المرور، ماذا تفعل؟', en: 'A message from an unknown email address asks for your password. What do you do?' },
        options: [
          { label: { ar: 'لا أفتحها ولا أرسل كلمة المرور', en: 'Do not open it or send the password' }, ok: true, note: { ar: 'صحيح! هذه رسالة تصيد إلكتروني.', en: 'Correct! That is a phishing message.' } },
          { label: { ar: 'أرسل كلمة المرور بسرعة', en: 'Send the password quickly' }, ok: false, note: { ar: 'لا تشارك كلمة المرور مع أي شخص.', en: 'Never share your password with anyone.' } },
        ],
      },
      {
        prompt: { ar: 'رابط يطلب بياناتك البنكية، ما التصرف الصحيح؟', en: 'A link asks for your bank details. What is right?' },
        options: [
          { label: { ar: 'أتجاهله وأخبر شخصًا بالغًا', en: 'Ignore it and tell an adult' }, ok: true, note: { ar: 'أحسنت! لا تُدخل بياناتك في روابط مجهولة.', en: 'Well done! Never enter your data on unknown links.' } },
          { label: { ar: 'أملأ البيانات لأرى ما سيحدث', en: 'Fill it in to see what happens' }, ok: false, note: { ar: 'بياناتك قد تُسرق. تجاهل الرابط.', en: 'Your data could be stolen. Ignore the link.' } },
        ],
      },
      {
        prompt: { ar: 'شخص يزعجك برسائل متكررة على مواقع التواصل، ماذا تفعل؟', en: 'Someone keeps sending you annoying messages on social media. What do you do?' },
        options: [
          { label: { ar: 'أحظره (Block) وأبلغ شخصًا مسؤولًا', en: 'Block them and tell a responsible adult' }, ok: true, note: { ar: 'صحيح! الحجب والإبلاغ يحميانك.', en: 'Correct! Blocking and reporting protect you.' } },
          { label: { ar: 'أرد عليه برسائل غاضبة', en: 'Reply angrily' }, ok: false, note: { ar: 'الرد يزيد المشكلة؛ احظر وأبلغ.', en: 'Replying makes it worse; block and report.' } },
        ],
      },
    ],
  },
  ethicsSorter: {
    title: { ar: 'مختبر الاستخدام الأخلاقي للتكنولوجيا', en: 'Ethical Use Lab' },
    steps: [
      {
        prompt: { ar: 'صورة صديقك على مواقع التواصل، هل تنشرها دون إذنه؟', en: 'Your friend’s photo is on social media. Do you repost it without asking?' },
        options: [
          { label: { ar: 'لا، أطلب الإذن أولًا', en: 'No, I ask permission first' }, ok: true, note: { ar: 'صحيح! بيانات الآخرين وصورهم تحتاج إذنهم.', en: 'Correct! Others’ photos and data need their permission.' } },
          { label: { ar: 'نعم، الصور متاحة للجميع', en: 'Yes, photos are public' }, ok: false, note: { ar: 'استخدام بيانات الآخرين دون إذن سلوك غير أخلاقي.', en: 'Using others’ data without permission is unethical.' } },
        ],
      },
      {
        prompt: { ar: 'استخدمت كلامًا من بحث لشخص آخر، ما الصواب؟', en: 'You used words from someone else’s research. What is right?' },
        options: [
          { label: { ar: 'أذكر المصدر في بحثي', en: 'I cite the source in my work' }, ok: true, note: { ar: 'ممتاز! ذكر المصدر يحفظ حقوق الآخرين.', en: 'Great! Citing keeps others’ rights.' } },
          { label: { ar: 'أنسب الكلام لنفسي', en: 'Claim the words as my own' }, ok: false, note: { ar: 'هذا يخالف حقوق الملكية الفكرية.', en: 'That breaks intellectual property rights.' } },
        ],
      },
      {
        prompt: { ar: 'تريد كتابة تعليق ساخر عن زميلك ليضحك الآخرون:', en: 'You want to post a mocking comment about a classmate for laughs:' },
        options: [
          { label: { ar: 'لا أكتبه؛ هذا تنمر إلكتروني', en: 'I do not post it; that is cyberbullying' }, ok: true, note: { ar: 'صحيح! التنمر الإلكتروني يؤذي الآخرين.', en: 'Correct! Cyberbullying hurts people.' } },
          { label: { ar: 'أكتبه وأشاركه مع الجميع', en: 'Post it and share it widely' }, ok: false, note: { ar: 'التنمر الإلكتروني ممنوع ومؤذٍ.', en: 'Cyberbullying is wrong and harmful.' } },
        ],
      },
    ],
  },
  searchSim: {
    title: { ar: 'مختبر عمليات البحث الذكي', en: 'Smart Search Lab' },
    steps: [
      {
        prompt: { ar: 'للبحث عن عبارة محددة بالضبط نضعها بين:', en: 'To search for an exact phrase we put it between:' },
        options: [
          { label: { ar: 'علامتي تنصيص " "', en: 'Quotation marks " "' }, ok: true, note: { ar: 'صحيح! علامات التنصيص تبحث عن العبارة كما هي.', en: 'Correct! Quotes search the exact phrase.' } },
          { label: { ar: 'قوسين ( )', en: 'Parentheses ( )' }, ok: false, note: { ar: 'علامات التنصيص هي المستخدمة للعبارة المحددة.', en: 'Quotation marks are used for exact phrases.' } },
        ],
      },
      {
        prompt: { ar: 'لاستبعاد كلمة من نتائج البحث نضع قبلها:', en: 'To exclude a word from results we put before it:' },
        options: [
          { label: { ar: 'الشرطة (-)', en: 'A minus sign (-)' }, ok: true, note: { ar: 'ممتاز! الشرطة تستبعد الكلمة من النتائج.', en: 'Great! The minus sign excludes the word.' } },
          { label: { ar: 'علامة الزائد (+)', en: 'A plus sign (+)' }, ok: false, note: { ar: 'علامة الزائد تُضمّن الكلمة، والشرطة تستبعدها.', en: 'Plus includes a word; minus excludes it.' } },
        ],
      },
      {
        prompt: { ar: 'للبحث عن معلومة باستخدام صورة نضغط على زر:', en: 'To search with a picture we press:' },
        options: [
          { label: { ar: 'الكاميرا', en: 'The camera button' }, ok: true, note: { ar: 'صحيح! البحث بالصورة يتم من زر الكاميرا.', en: 'Correct! Image search uses the camera button.' } },
          { label: { ar: 'الإغلاق', en: 'The close button' }, ok: false, note: { ar: 'زر الإغلاق يغلق النافذة فقط.', en: 'The close button just closes the window.' } },
        ],
      },
    ],
  },
  fraudCase: {
    title: { ar: 'مختبر الجهات المسؤولة عن المخاطر', en: 'Responsible Bodies Lab' },
    steps: [
      {
        prompt: { ar: 'تعرضت لمحاولة احتيال على الإنترنت، بمن تتواصل؟', en: 'You faced an online scam attempt. Who do you contact?' },
        options: [
          { label: { ar: 'إدارة مكافحة جرائم الإنترنت', en: 'The cybercrime unit' }, ok: true, note: { ar: 'صحيح! هي الجهة المسؤولة عن هذه المخاطر.', en: 'Correct! It is the responsible body for these risks.' } },
          { label: { ar: 'شركة الألعاب', en: 'A games company' }, ok: false, note: { ar: 'شركات الألعاب ليست جهة مسؤولة عن الجرائم الإلكترونية.', en: 'Games companies do not handle cybercrime.' } },
        ],
      },
      {
        prompt: { ar: 'شخص مجهول يطلب رمز التحقق الذي وصلك على هاتفك:', en: 'A stranger asks for the verification code sent to your phone:' },
        options: [
          { label: { ar: 'لا أشاركه وأبلغ شخصًا مسؤولًا', en: 'Never share it and tell a responsible adult' }, ok: true, note: { ar: 'أحسنت! رمز التحقق سري مثل كلمة المرور.', en: 'Well done! A verification code is as secret as a password.' } },
          { label: { ar: 'أشاركه ليحل المشكلة', en: 'Share it so the problem is solved' }, ok: false, note: { ar: 'مشاركة الرمز تسمح للآخرين بالدخول لحسابك.', en: 'Sharing the code lets others into your account.' } },
        ],
      },
      {
        prompt: { ar: 'موقع يعرض منتجًا مقلدًا بسعر مغرٍ جدًا:', en: 'A site offers a counterfeit product at a tempting price:' },
        options: [
          { label: { ar: 'لا أدفع وأبلغ الجهة المسؤولة', en: 'Do not pay, and report it' }, ok: true, note: { ar: 'صحيح! المواقع غير الموثوقة خطر على أموالك وبياناتك.', en: 'Correct! Untrustworthy sites risk your money and data.' } },
          { label: { ar: 'أدفع بسرعة قبل انتهاء العرض', en: 'Pay quickly before the offer ends' }, ok: false, note: { ar: 'لا تدفع في موقع غير موثوق.', en: 'Never pay on an untrusted site.' } },
        ],
      },
    ],
  },
  passwordLab: {
    title: { ar: 'مختبر الأمان الرقمي', en: 'Digital Security Lab' },
    steps: [
      {
        prompt: { ar: 'أي كلمة مرور أقوى؟', en: 'Which password is stronger?' },
        options: [
          { label: { ar: 'QdV!@VIM756', en: 'QdV!@VIM756' }, ok: true, note: { ar: 'صحيح! تحتوي حروفًا كبيرة وصغيرة وأرقامًا ورموزًا.', en: 'Correct! It mixes cases, numbers and symbols.' } },
          { label: { ar: '123456', en: '123456' }, ok: false, note: { ar: 'كلمة مرور ضعيفة وسهلة التخمين.', en: 'That is weak and easy to guess.' } },
        ],
      },
      {
        prompt: { ar: 'أفضل طريقة لحفظ كلمات المرور بأمان:', en: 'The best way to keep passwords safe:' },
        options: [
          { label: { ar: 'استخدام برنامج إدارة كلمات المرور', en: 'Use a password manager' }, ok: true, note: { ar: 'ممتاز! برنامج إدارة كلمات المرور يحفظها بأمان.', en: 'Great! A password manager stores them safely.' } },
          { label: { ar: 'كتابتها على ورقة ملصقة بالشاشة', en: 'Writing them on a note stuck to the screen' }, ok: false, note: { ar: 'هذه طريقة غير آمنة إطلاقًا.', en: 'That is completely unsafe.' } },
        ],
      },
      {
        prompt: { ar: 'البرنامج الذي يكشف الفيروسات ويحمي جهازك:', en: 'The program that detects viruses and protects your device:' },
        options: [
          { label: { ar: 'برنامج مكافحة الفيروسات', en: 'Antivirus program' }, ok: true, note: { ar: 'صحيح! مكافح الفيروسات يحمي الجهاز.', en: 'Correct! Antivirus protects the device.' } },
          { label: { ar: 'برنامج الرسام', en: 'Paint' }, ok: false, note: { ar: 'الرسام للرسم والتلوين فقط.', en: 'Paint is only for drawing.' } },
        ],
      },
    ],
  },
  reportBuilder: {
    title: { ar: 'مختبر المشروع التطبيقي', en: 'Applied Project Lab' },
    steps: [
      {
        prompt: { ar: 'لإعداد تقرير رقمي بمؤثرات وصور نستخدم:', en: 'To build a digital report with effects and images we use:' },
        options: [
          { label: { ar: 'برنامج PowerPoint', en: 'PowerPoint' }, ok: true, note: { ar: 'صحيح! PowerPoint للعروض والتقارير الرقمية.', en: 'Correct! PowerPoint builds digital reports and presentations.' } },
          { label: { ar: 'الطابعة', en: 'The printer' }, ok: false, note: { ar: 'الطابعة تُخرج الورق ولا تُعدّ العرض.', en: 'A printer outputs paper; it does not build the report.' } },
        ],
      },
      {
        prompt: { ar: 'لعرض البيانات في جدول ورسم بياني نستخدم:', en: 'To show data in a table and chart we use:' },
        options: [
          { label: { ar: 'برنامج Excel', en: 'Excel' }, ok: true, note: { ar: 'ممتاز! Excel يمثّل البيانات بالرسوم البيانية.', en: 'Great! Excel represents data with charts.' } },
          { label: { ar: 'برنامج الرسام', en: 'Paint' }, ok: false, note: { ar: 'الرسام للرسم الحر وليس للجداول والرسوم البيانية.', en: 'Paint is for free drawing, not sheets and charts.' } },
        ],
      },
      {
        prompt: { ar: 'عند إعداد الملصق الإعلاني يجب أن تكون الكتابة:', en: 'When making a poster, the writing should be:' },
        options: [
          { label: { ar: 'سهلة القراءة وواضحة', en: 'Easy to read and clear' }, ok: true, note: { ar: 'صحيح! وضوح الكتابة وتناسق العناوين مطلوب.', en: 'Correct! Clear writing and consistent headings are required.' } },
          { label: { ar: 'صعبة القراءة لجذب الانتباه', en: 'Hard to read to grab attention' }, ok: false, note: { ar: 'الكتابة الصعبة تُبعد القارئ.', en: 'Hard-to-read text puts readers off.' } },
        ],
      },
    ],
  },
};



function getPasswordStrength(pw: string, lang: Language) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  const levels = [
    { label: lang === 'ar' ? 'ضعيفة جداً' : 'Very Weak', color: 'bg-[#d92662]', pct: 20 },
    { label: lang === 'ar' ? 'ضعيفة' : 'Weak', color: 'bg-[#d92662]', pct: 35 },
    { label: lang === 'ar' ? 'متوسطة' : 'Fair', color: 'bg-[#e3a018]', pct: 55 },
    { label: lang === 'ar' ? 'جيدة' : 'Good', color: 'bg-[#0096cc]', pct: 78 },
    { label: lang === 'ar' ? 'قوية جداً!' : 'Very Strong!', color: 'bg-[#0f8a5f]', pct: 100 },
  ];
  const idx = Math.max(0, Math.min(4, score - 1));
  return { score, ...levels[idx] };
}

export function LessonView({
  lang,
  lessons,
  currentLessonId,
  lessonProgress,
  onSelectLesson,
  onMarkPart,
  onReward,
  onPlayLessonGame,
  onSfx,
}: LessonViewProps) {
  const lesson = useMemo(
    () => lessons.find((item) => item.id === currentLessonId) ?? lessons[0],
    [lessons, currentLessonId]
  );

  const [tab, setTab] = useState<LessonTab>('learn');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [freqAnswers, setFreqAnswers] = useState<Record<number, number>>({});
  const [quizRewarded, setQuizRewarded] = useState(false);
  const [freqRewarded, setFreqRewarded] = useState(false);

  // Activity states
  const [htmlCode, setHtmlCode] = useState(DEFAULT_HTML_SNIPPET);
  const [passwordInput, setPasswordInput] = useState('Hero2026!');
  const [labAnswers, setLabAnswers] = useState<Record<number, number>>({});

  // خلط الأسئلة والاختيارات في اختبار الدرس وفي الأسئلة الأكثر تكراراً
  const [quizOrder, setQuizOrder] = useState<number[]>([]);
  const [quizOptionOrders, setQuizOptionOrders] = useState<Record<number, number[]>>({});
  const [freqOrder, setFreqOrder] = useState<number[]>([]);
  const [freqOptionOrders, setFreqOptionOrders] = useState<Record<number, number[]>>({});

  useEffect(() => {
    setQuizAnswers({});
    setFreqAnswers({});
    setQuizRewarded(false);
    setFreqRewarded(false);
    setLabAnswers({});
    setQuizOrder(nextOrder(lesson.quiz.length));
    setQuizOptionOrders(nextOptionOrders(lesson.quiz.map((q) => q.opts.length)));
    setFreqOrder(nextOrder(lesson.frequentQuestions.length));
    setFreqOptionOrders(nextOptionOrders(lesson.frequentQuestions.map((q) => q.opts.length)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  const progress = lessonProgress[lesson.id];
  const pct = getLessonCompletionPct(progress);
  const isRtl = lang === 'ar';

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    if (quizAnswers[qIdx] !== undefined) return;
    const isCorrect = lesson.quiz[qIdx].ans === optIdx;
    onSfx(isCorrect ? 'ok' : 'bad');
    const next = { ...quizAnswers, [qIdx]: optIdx };
    setQuizAnswers(next);
    if (Object.keys(next).length === lesson.quiz.length) {
      onMarkPart(lesson.id, 'quiz');
      if (!quizRewarded) {
        const correctCount = lesson.quiz.filter((q, idx) => next[idx] === q.ans).length;
        setQuizRewarded(true);
        onReward(correctCount >= 2 ? 3 : 1, correctCount * 15);
        onSfx('win');
      }
    }
  };

  const handleSelectFreq = (qIdx: number, optIdx: number) => {
    if (freqAnswers[qIdx] !== undefined) return;
    const isCorrect = lesson.frequentQuestions[qIdx].ans === optIdx;
    onSfx(isCorrect ? 'ok' : 'bad');
    const next = { ...freqAnswers, [qIdx]: optIdx };
    setFreqAnswers(next);
    if (Object.keys(next).length === lesson.frequentQuestions.length) {
      onMarkPart(lesson.id, 'frequent');
      if (!freqRewarded) {
        const correctCount = lesson.frequentQuestions.filter((q, idx) => next[idx] === q.ans).length;
        setFreqRewarded(true);
        onReward(correctCount >= 2 ? 3 : 1, correctCount * 12);
        onSfx('win');
      }
    }
  };

  const handleLabChoice = (stepIdx: number, optIdx: number, ok: boolean, totalSteps: number) => {
    onSfx(ok ? 'ok' : 'bad');
    const next = { ...labAnswers, [stepIdx]: optIdx };
    setLabAnswers(next);
    if (Object.keys(next).length >= totalSteps) {
      onMarkPart(lesson.id, 'activity');
    }
  };

  const quizScore = lesson.quiz.filter((q, idx) => quizAnswers[idx] === q.ans).length;
  const freqScore = lesson.frequentQuestions.filter((q, idx) => freqAnswers[idx] === q.ans).length;
  const pwStrength = getPasswordStrength(passwordInput, lang);
  const currentLab = LAB_SCENARIOS[lesson.activityType] ?? LAB_SCENARIOS.hardwareSorter;

  const prevId = lesson.id > 0 ? lesson.id - 1 : lessons.length - 1;
  const nextId = lesson.id < lessons.length - 1 ? lesson.id + 1 : 0;

  return (
    <div className="space-y-5">
      {/* Lesson selector & progress bar */}
      <div className="sticker-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex-1 min-w-0">
          <label
            htmlFor="lesson-picker"
            className="block text-xs font-extrabold uppercase tracking-wider text-[#7c52aa] mb-1.5"
          >
            {t(UI_COPY.lesson.selectLabel, lang)}
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onSfx('click');
                onSelectLesson(prevId);
              }}
              aria-label={t(UI_COPY.lesson.prevLesson, lang)}
              className="shrink-0 w-10 h-10 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 flex items-center justify-center text-[#2e1a28] hover:border-[#c2207f] cursor-pointer"
            >
              {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <select
              id="lesson-picker"
              value={lesson.id}
              onChange={(e) => {
                onSfx('click');
                onSelectLesson(Number(e.target.value));
              }}
              className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-[#fef7ff] border-2 border-[#c2207f]/30 font-extrabold text-sm text-[#2e1a28] focus:outline-none focus:border-[#c2207f] cursor-pointer"
            >
              {lessons.map((item) => (
                <option key={item.id} value={item.id}>
                  {t(UI_COPY.lesson.unitShort, lang)} {item.unit} · {t(UI_COPY.lesson.lessonShort, lang)} {item.num}: {t(item.title, lang)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                onSfx('click');
                onSelectLesson(nextId);
              }}
              aria-label={t(UI_COPY.lesson.nextLesson, lang)}
              className="shrink-0 w-10 h-10 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 flex items-center justify-center text-[#2e1a28] hover:border-[#c2207f] cursor-pointer"
            >
              {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="lg:w-64 shrink-0">
          <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
            <span className="text-[#5e4656]">{t(UI_COPY.lesson.progressLabel, lang)}</span>
            <span className="text-[#c2207f] tabular-nums">{pct}%</span>
          </div>
          <div className="h-3 rounded-full bg-[#f0dff0] overflow-hidden border border-[#2e1a28]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c2207f] via-[#7c52aa] to-[#0096cc] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1.5 text-[11px] font-bold text-[#5e4656]">
            <span className={progress?.read ? 'text-[#0f8a5f]' : ''}>{progress?.read ? '✓' : '○'} {lang === 'ar' ? 'الشرح' : 'Read'}</span>
            <span className={progress?.mindmap ? 'text-[#0f8a5f]' : ''}>{progress?.mindmap ? '✓' : '○'} {lang === 'ar' ? 'خريطة' : 'Map'}</span>
            <span className={progress?.activity ? 'text-[#0f8a5f]' : ''}>{progress?.activity ? '✓' : '○'} {lang === 'ar' ? 'نشاط' : 'Lab'}</span>
            <span className={progress?.frequent ? 'text-[#0f8a5f]' : ''}>{progress?.frequent ? '✓' : '○'} {lang === 'ar' ? 'متكرر' : 'Freq'}</span>
            <span className={progress?.quiz ? 'text-[#0f8a5f]' : ''}>{progress?.quiz ? '✓' : '○'} {lang === 'ar' ? 'اختبار' : 'Quiz'}</span>
          </div>
        </div>
      </div>

      {/* Hero card with 3D model */}
      <div className="sticker-card-sky p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#0073a1]">
            <span>{t(UI_COPY.lesson.unitShort, lang)} {lesson.unit}</span>
            <span>/</span>
            <span>{t(lesson.unitTitle, lang)}</span>
            <span>/</span>
            <span className="text-[#c2207f]">
              {t(UI_COPY.lesson.lessonShort, lang)} {lesson.num}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#c2207f] text-white flex items-center justify-center shrink-0 shadow-[0_4px_0_rgba(46,26,40,0.16)] animate-float-bob">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2e1a28] leading-tight">
                {t(lesson.title, lang)}
              </h2>
              <p className="text-xs font-extrabold text-[#7c52aa] mt-1">
                {t(lesson.heroHost, lang)}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base font-semibold text-[#3f2c3a] leading-relaxed">
            {t(lesson.intro, lang)}
          </p>

          <div className="bg-[#f4fbff] border-2 border-[#0096cc]/25 rounded-2xl p-3.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#0073a1] mb-2">
              <Target className="w-4 h-4" />
              <span>{t(UI_COPY.lesson.objectivesTitle, lang)}</span>
            </div>
            <ul className="space-y-1.5 text-sm font-semibold text-[#2e1a28]">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0096cc] font-black shrink-0">{idx + 1}.</span>
                  <span>{t(obj, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border-2 border-[#0096cc]/30 bg-white">
            <div className="h-56 sm:h-64 w-full">
              <Lesson3DModel lang={lang} modelType={lesson.modelType} label={t(lesson.title, lang)} />
            </div>
            <div className="px-3 py-2 bg-[#f0f9ff] border-t border-[#0096cc]/20 text-center text-[11px] font-bold text-[#0073a1]">
              {t(UI_COPY.lesson.dragHint, lang)}
            </div>
          </div>
        </div>
      </div>

            {/* الشرح الصوتي — ملف عربي للواجهة العربية وملف إنجليزي للواجهة الإنجليزية */}
      {lessonAudioSrc(lang, lesson.id) && (
        <LessonAudioPlayer lang={lang} lessonId={lesson.id} src={lessonAudioSrc(lang, lesson.id) as string} />
      )}

      {/* Segmented tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 bg-[#f8eef8] p-2 rounded-2xl border-2 border-[#2e1a28]/10">
        {([
          { id: 'learn' as const, label: UI_COPY.lesson.tabLearn, icon: BookOpen, done: progress?.read },
          { id: 'map' as const, label: UI_COPY.lesson.tabMap, icon: Network, done: progress?.mindmap && progress?.activity },
          { id: 'frequent' as const, label: UI_COPY.lesson.tabFrequent, icon: Flame, done: progress?.frequent, count: lesson.frequentQuestions.length },
          { id: 'quiz' as const, label: UI_COPY.lesson.tabQuiz, icon: HelpCircle, done: progress?.quiz, count: lesson.quiz.length },
        ]).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSfx('click');
                setTab(item.id);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-extrabold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#c2207f] text-white shadow-[0_3px_0_rgba(46,26,40,0.18)]'
                  : 'bg-white text-[#2e1a28] border border-[#2e1a28]/10 hover:border-[#c2207f]/40'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{t(item.label, lang)}</span>
              {typeof item.count === 'number' && (
                <span className={`tabular-nums text-[11px] font-black ${active ? 'text-white/90' : 'text-[#7c52aa]'}`}>
                  ({item.count})
                </span>
              )}
              {item.done && (
                <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-white' : 'text-[#0f8a5f]'}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Detailed Explanation & Key Elements */}
      {tab === 'learn' && (
        <div className="space-y-5">
          {/* Summary + mark read */}
          <div className="sticker-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#c2207f]" />
                {t(UI_COPY.lesson.summaryTitle, lang)}
              </h3>
              <button
                type="button"
                onClick={() => {
                  onMarkPart(lesson.id, 'read');
                  if (!progress?.read) {
                    onReward(1, 20);
                  }
                  onSfx('ok');
                }}
                className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all ${
                  progress?.read
                    ? 'bg-[#e6f7f0] text-[#0f8a5f] border-2 border-[#0f8a5f]/40'
                    : 'bg-[#c2207f] text-white shadow-[0_3px_0_rgba(46,26,40,0.18)] hover:opacity-95'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {t(progress?.read ? UI_COPY.lesson.readDone : UI_COPY.lesson.markRead, lang)}
              </button>
            </div>
            <p className="text-sm sm:text-base leading-relaxed font-semibold text-[#3f2c3a]">
              {t(lesson.summary, lang)}
            </p>
          </div>

          {/* Detailed sections */}
          <div className="sticker-card-grape p-5 sm:p-6 space-y-6">
            <div>
              <h3 className="text-xl font-black text-[#2e1a28]">
                {t(UI_COPY.lesson.detailedTitle, lang)}
              </h3>
              <p className="text-xs font-bold text-[#6e527a] mt-1">
                {t(UI_COPY.lesson.detailedSub, lang)}
              </p>
            </div>

            {lesson.detailedSections.map((sec, sIdx) => {
              const layout = sec.layout ?? 'grid';
              const gridClass =
                layout === 'compare'
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-3.5'
                  : layout === 'steps' || layout === 'list'
                    ? 'space-y-3'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-3.5';

              return (
                <section key={sIdx} className="space-y-3">
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-[#7c52aa]">
                      {t(sec.heading, lang)}
                    </h4>
                    {sec.lead && (
                      <p className="text-xs sm:text-sm font-semibold text-[#5e4656] mt-0.5">
                        {t(sec.lead, lang)}
                      </p>
                    )}
                  </div>

                  <div className={gridClass}>
                    {sec.items.map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="bg-[#fdf8ff] border-2 border-[#7c52aa]/20 rounded-2xl p-4 flex flex-col gap-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-black text-sm sm:text-base text-[#2e1a28]">
                            {layout === 'steps' && (
                              <span className="w-6 h-6 rounded-lg bg-[#7c52aa] text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                                {iIdx + 1}
                              </span>
                            )}
                            <span>{t(item.title, lang)}</span>
                          </div>
                          {item.code && (
                            <code
                              dir="ltr"
                              className="px-2 py-0.5 rounded-lg bg-[#2e1a28] text-[#ffe8f6] text-xs font-bold font-mono"
                            >
                              {item.code}
                            </code>
                          )}
                          {item.tag && (
                            <span className="text-[11px] font-extrabold text-[#c2207f]">
                              {t(item.tag, lang)}
                            </span>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm font-semibold text-[#473241] leading-relaxed">
                          {t(item.description, lang)}
                        </p>

                        {item.points && item.points.length > 0 && (
                          <ul className="space-y-1 pt-1 border-t border-[#7c52aa]/15 text-xs sm:text-sm font-semibold text-[#2e1a28]">
                            {item.points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="text-[#c2207f] font-black shrink-0">•</span>
                                <span>{t(pt, lang)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Terms & Examples */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="sticker-card p-5 space-y-3">
              <h3 className="text-base sm:text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#c2207f]" />
                {t(UI_COPY.lesson.termsTitle, lang)}
              </h3>
              <dl className="divide-y divide-[#2e1a28]/10">
                {lesson.terms.map((item, idx) => (
                  <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                    <dt className="font-black text-sm text-[#c2207f]">{t(item.term, lang)}</dt>
                    <dd className="text-xs sm:text-sm font-semibold text-[#473241] mt-0.5 leading-relaxed">
                      {t(item.def, lang)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="sticker-card-sky p-5 space-y-3">
              <h3 className="text-base sm:text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#0096cc]" />
                {t(UI_COPY.lesson.examplesTitle, lang)}
              </h3>
              <ul className="space-y-2.5">
                {lesson.examples.map((ex, idx) => (
                  <li
                    key={idx}
                    className="bg-[#f4fbff] border border-[#0096cc]/25 rounded-xl p-3 text-xs sm:text-sm font-semibold text-[#2e1a28] flex items-start justify-between gap-3"
                  >
                    <span className="leading-relaxed">{t(ex.text, lang)}</span>
                    <span
                      className={`shrink-0 text-[10px] font-extrabold ${
                        ex.enriched ? 'text-[#7c52aa]' : 'text-[#0073a1]'
                      }`}
                    >
                      {t(ex.enriched ? UI_COPY.lesson.enriched : UI_COPY.lesson.fromCurriculum, lang)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Mind Map & Interactive Lab */}
      {tab === 'map' && (
        <div className="space-y-5">
          <MindMapView
            lesson={lesson}
            lang={lang}
            onInteract={() => onMarkPart(lesson.id, 'mindmap')}
            onSfx={onSfx}
          />

          <div className="sticker-card-sky p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#0096cc]" />
                {lesson.activityType === 'htmlSandbox'
                  ? (lang === 'ar' ? 'مختبر محرر HTML المباشر' : 'Live HTML Sandbox Lab')
                  : lesson.activityType === 'passwordLab'
                    ? (lang === 'ar' ? 'مختبر فحص قوة كلمة المرور' : 'Password Strength Lab')
                    : t(currentLab.title, lang)}
              </h3>
              {progress?.activity && (
                <span className="text-xs font-extrabold text-[#0f8a5f] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  {lang === 'ar' ? 'تم النشاط (+20%)' : 'Completed (+20%)'}
                </span>
              )}
            </div>

            {lesson.activityType === 'htmlSandbox' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <textarea
                    dir="ltr"
                    value={htmlCode}
                    onChange={(e) => {
                      setHtmlCode(e.target.value);
                      onMarkPart(lesson.id, 'activity');
                    }}
                    rows={8}
                    className="w-full p-3 rounded-xl bg-[#2e1a28] text-[#fef7ff] font-mono text-xs leading-relaxed border-2 border-[#0096cc]/40 focus:outline-none focus:border-[#c2207f]"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setHtmlCode(DEFAULT_HTML_SNIPPET);
                        onSfx('click');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#f8eef8] border border-[#2e1a28]/15 text-xs font-extrabold text-[#2e1a28] cursor-pointer"
                    >
                      {lang === 'ar' ? 'إعادة المثال الأساسي' : 'Reset Sample'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHtmlCode((prev) => `${prev}\n<p><strong>${lang === 'ar' ? 'سطر جديد من إبداعك!' : 'New line created by you!'}</strong></p>`);
                        onMarkPart(lesson.id, 'activity');
                        onSfx('ok');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0096cc] text-white text-xs font-extrabold cursor-pointer"
                    >
                      {lang === 'ar' ? '+ إضافة فقرة' : '+ Add Paragraph'}
                    </button>
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border-2 border-[#0096cc]/30 bg-white min-h-[200px]">
                  <iframe
                    title="HTML Live Preview"
                    sandbox=""
                    srcDoc={htmlCode}
                    className="w-full h-56 border-0 bg-white"
                  />
                </div>
              </div>
            ) : lesson.activityType === 'passwordLab' ? (
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    dir="ltr"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (e.target.value.length >= 8) {
                        onMarkPart(lesson.id, 'activity');
                      }
                    }}
                    placeholder={lang === 'ar' ? 'اكتب كلمة مرور لاختبار قوتها...' : 'Type a password to test strength...'}
                    className="w-full max-w-md h-12 px-4 rounded-xl bg-white border-2 border-[#0096cc]/40 font-mono text-base font-bold text-[#2e1a28] focus:outline-none focus:border-[#c2207f]"
                  />
                </div>
                <div className="max-w-md space-y-2">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span>{lang === 'ar' ? 'مستوى القوة' : 'Strength Level'}</span>
                    <span className="text-[#2e1a28] tabular-nums">{pwStrength.label} ({pwStrength.score}/5)</span>
                  </div>
                  <div className="h-3 rounded-full bg-[#e6edf2] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${pwStrength.color}`}
                      style={{ width: `${pwStrength.pct}%` }}
                    />
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-bold text-[#473241] pt-1">
                    <li className={passwordInput.length >= 8 ? 'text-[#0f8a5f]' : ''}>
                      {passwordInput.length >= 8 ? '✓' : '○'} {lang === 'ar' ? '8 أحرف على الأقل' : '8+ characters'}
                    </li>
                    <li className={/[A-Z]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[A-Z]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'حرف كبير (A-Z)' : 'Uppercase (A-Z)'}
                    </li>
                    <li className={/[a-z]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[a-z]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'حرف صغير (a-z)' : 'Lowercase (a-z)'}
                    </li>
                    <li className={/[0-9]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[0-9]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'أرقام (0-9)' : 'Numbers (0-9)'}
                    </li>
                    <li className={/[^A-Za-z0-9]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[^A-Za-z0-9]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'رموز خاصة (!@#)' : 'Special symbols (!@#)'}
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {currentLab.steps.map((step, sIdx) => {
                  const chosen = labAnswers[sIdx];
                  return (
                    <div key={sIdx} className="bg-[#f4fbff] border border-[#0096cc]/25 rounded-2xl p-4 space-y-2.5">
                      <p className="font-extrabold text-sm text-[#2e1a28]">
                        {sIdx + 1}. {t(step.prompt, lang)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {step.options.map((opt, oIdx) => {
                          const picked = chosen === oIdx;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleLabChoice(sIdx, oIdx, opt.ok, currentLab.steps.length)}
                              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                                picked
                                  ? opt.ok
                                    ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                                    : 'bg-[#fdebf0] border-[#d92662] text-[#d92662]'
                                  : 'bg-white border-[#0096cc]/25 text-[#2e1a28] hover:border-[#0096cc]'
                              }`}
                            >
                              {t(opt.label, lang)}
                            </button>
                          );
                        })}
                      </div>
                      {chosen !== undefined && (
                        <p
                          className={`text-xs font-bold ${
                            step.options[chosen].ok ? 'text-[#0f8a5f]' : 'text-[#d92662]'
                          }`}
                        >
                          {t(step.options[chosen].note, lang)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Most Frequent Exam Questions */}
      {tab === 'frequent' && (
        <div className="sticker-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-black text-[#2e1a28] flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#c2207f]" />
                {t(UI_COPY.lesson.frequentTitle, lang)}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#5e4656] mt-1">
                {t(UI_COPY.lesson.frequentSub, lang)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFreqAnswers({});
                setFreqRewarded(false);
                setFreqOrder((prev) => nextOrder(lesson.frequentQuestions.length, prev));
                setFreqOptionOrders((prev) =>
                  nextOptionOrders(lesson.frequentQuestions.map((q) => q.opts.length), prev)
                );
                onSfx('click');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 text-xs font-extrabold text-[#2e1a28] flex items-center gap-1.5 cursor-pointer hover:border-[#c2207f]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t(UI_COPY.lesson.retryFrequent, lang)}
            </button>
          </div>

          <div className="space-y-4">
            {displayOrder(freqOrder, lesson.frequentQuestions.length).map((idx, pos) => {
              const fq = lesson.frequentQuestions[idx];
              const picked = freqAnswers[idx];
              const isCorrect = picked === fq.ans;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-[#c2207f]/20 bg-[#fff9fd] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="text-[#c2207f] tabular-nums">
                      #{pos + 1} · {fq.type === 'tf' ? (lang === 'ar' ? 'صح أم خطأ' : 'True / False') : (lang === 'ar' ? 'اختيار من متعدد' : 'MCQ')}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-[#5e4656]">{t(fq.source, lang)}</span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#fff0f7] border border-[#c2207f]/30 text-[#c2207f] tabular-nums">
                        {t(UI_COPY.lesson.askedTimes, lang)} {fq.frequency} {t(UI_COPY.lesson.timesUnit, lang)}
                      </span>
                    </div>
                  </div>

                  <p className="font-extrabold text-sm sm:text-base text-[#2e1a28]">
                    {t(fq.q, lang)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayOrder(freqOptionOrders[idx], fq.opts.length).map((oIdx) => {
                      const opt = fq.opts[oIdx];
                      const answered = picked !== undefined;
                      const isRightOpt = oIdx === fq.ans;
                      const isPickedOpt = oIdx === picked;
                      let cls = 'bg-white border-[#2e1a28]/15 text-[#2e1a28] hover:border-[#c2207f]';
                      if (answered) {
                        if (isRightOpt) cls = 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]';
                        else if (isPickedOpt) cls = 'bg-[#fdebf0] border-[#d92662] text-[#d92662]';
                        else cls = 'bg-[#f8f5f8] border-[#2e1a28]/10 text-[#6e527a] opacity-75';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectFreq(idx, oIdx)}
                          className={`text-start px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold transition-all flex items-center justify-between gap-2 ${cls} ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                          <span>{t(opt, lang)}</span>
                          {answered && isRightOpt && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          {answered && isPickedOpt && !isRightOpt && <XCircle className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {picked !== undefined && (
                    <div
                      className={`text-xs sm:text-sm font-bold rounded-xl px-3 py-2 ${
                        isCorrect
                          ? 'bg-[#e6f7f0] text-[#0f8a5f]'
                          : 'bg-[#fdebf0] text-[#b41b4e]'
                      }`}
                    >
                      {t(isCorrect ? UI_COPY.lesson.correctMsg : UI_COPY.lesson.wrongMsg, lang)}{' '}
                      {t(fq.exp, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {Object.keys(freqAnswers).length === lesson.frequentQuestions.length && (
            <div className="rounded-2xl bg-[#f8eef8] border-2 border-[#c2207f]/30 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="font-black text-base text-[#2e1a28] tabular-nums">
                {lang === 'ar'
                  ? `نتيجة الأسئلة المتكررة: ${freqScore} / ${lesson.frequentQuestions.length}`
                  : `Repeated Questions Score: ${freqScore} / ${lesson.frequentQuestions.length}`}
              </div>
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  setTab('quiz');
                }}
                className="px-4 py-2 rounded-xl bg-[#c2207f] text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                {t(UI_COPY.lesson.tabQuiz, lang)}
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Lesson Quiz */}
      {tab === 'quiz' && (
        <div className="sticker-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-black text-[#2e1a28] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#7c52aa]" />
              {t(UI_COPY.lesson.quizTitle, lang)}
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  onPlayLessonGame(lesson.id);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#0096cc] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-[0_3px_0_rgba(46,26,40,0.16)]"
              >
                <Gamepad2 className="w-4 h-4" />
                {t(UI_COPY.lesson.playLessonGame, lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizRewarded(false);
                  setQuizOrder((prev) => nextOrder(lesson.quiz.length, prev));
                  setQuizOptionOrders((prev) =>
                    nextOptionOrders(lesson.quiz.map((q) => q.opts.length), prev)
                  );
                  onSfx('click');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 text-xs font-extrabold text-[#2e1a28] flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t(UI_COPY.lesson.retryQuiz, lang)}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {displayOrder(quizOrder, lesson.quiz.length).map((idx, pos) => {
              const q = lesson.quiz[idx];
              const picked = quizAnswers[idx];
              const isCorrect = picked === q.ans;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-[#7c52aa]/20 bg-[#fcf9ff] p-4 space-y-3"
                >
                  <div className="text-xs font-extrabold text-[#7c52aa]">
                    #{pos + 1} · {q.type === 'tf' ? (lang === 'ar' ? 'صح أم خطأ' : 'True / False') : (lang === 'ar' ? 'اختيار من متعدد' : 'MCQ')}
                  </div>
                  <p className="font-extrabold text-sm sm:text-base text-[#2e1a28]">{t(q.q, lang)}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayOrder(quizOptionOrders[idx], q.opts.length).map((oIdx) => {
                      const opt = q.opts[oIdx];
                      const answered = picked !== undefined;
                      const isRightOpt = oIdx === q.ans;
                      const isPickedOpt = oIdx === picked;
                      let cls = 'bg-white border-[#2e1a28]/15 text-[#2e1a28] hover:border-[#7c52aa]';
                      if (answered) {
                        if (isRightOpt) cls = 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]';
                        else if (isPickedOpt) cls = 'bg-[#fdebf0] border-[#d92662] text-[#d92662]';
                        else cls = 'bg-[#f8f5f8] border-[#2e1a28]/10 text-[#6e527a] opacity-75';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectQuiz(idx, oIdx)}
                          className={`text-start px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold transition-all flex items-center justify-between gap-2 ${cls} ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                          <span>{t(opt, lang)}</span>
                          {answered && isRightOpt && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          {answered && isPickedOpt && !isRightOpt && <XCircle className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <div
                      className={`text-xs sm:text-sm font-bold rounded-xl px-3 py-2 ${
                        isCorrect
                          ? 'bg-[#e6f7f0] text-[#0f8a5f]'
                          : 'bg-[#fdebf0] text-[#b41b4e]'
                      }`}
                    >
                      {t(isCorrect ? UI_COPY.lesson.correctMsg : UI_COPY.lesson.wrongMsg, lang)}{' '}
                      {t(q.exp, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {Object.keys(quizAnswers).length === lesson.quiz.length && (
            <div className="rounded-2xl bg-[#f4fbff] border-2 border-[#0096cc]/35 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="font-black text-base text-[#2e1a28] tabular-nums">
                {lang === 'ar'
                  ? `نتيجة الاختبار: ${quizScore} / ${lesson.quiz.length}`
                  : `Quiz Score: ${quizScore} / ${lesson.quiz.length}`}
              </div>
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  onSelectLesson(nextId);
                  setTab('learn');
                }}
                className="px-4 py-2 rounded-xl bg-[#c2207f] text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                {t(UI_COPY.lesson.nextLesson, lang)}
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
