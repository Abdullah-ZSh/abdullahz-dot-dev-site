// All site copy lives here, in both languages.
import type { DrawingName } from "./drawings";

export type Lang = "ar" | "en";

export const EMAIL = "abdullah.z.alsharaan@gmail.com";
export const GITHUB = "https://github.com/Abdullah-ZSh";
export const X = "https://x.com/A_Alsharaan";

interface Chapter {
  drawing: DrawingName;
  title: string;
  paragraphs: string[];
}

interface Logo {
  /** One file per theme: for light and for dark backgrounds. */
  light: string;
  dark: string;
  width: number;
  height: number;
}

interface Project {
  /** The project's own logo, or one of our drawings when it has none. */
  logo?: Logo;
  drawing?: DrawingName;
  name: string;
  description: string;
  /** Live address, without the protocol. */
  url?: string;
  /** Short remark under the description, such as availability or an exhibition. */
  note?: string;
}

interface Certificate {
  issuer: string;
  title: string;
  detail: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  verify?: string;
}

interface Copy {
  name: string;
  nav: { home: string; projects: string; label: string; skip: string };
  switchLang: string;
  theme: string;
  home: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    cta: string;
    chapters: Chapter[];
    end: { title: string; text: string; lamp: string };
  };
  projects: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    visit: string;
    items: Project[];
    certsHeading: string;
    certs: Certificate[];
    openCert: string;
    verify: string;
  };
  contact: { heading: string; text: string };
  notFound: { title: string; text: string; back: string };
}

export const copy: Record<Lang, Copy> = {
  ar: {
    name: "عبدالله الشرعان",
    nav: {
      home: "حكايتي",
      projects: "أعمالي",
      label: "التنقل الرئيسي",
      skip: "انتقل للمحتوى",
    },
    switchLang: "English",
    theme: "بدّل بين الفاتح والداكن",
    home: {
      title: "عبدالله الشرعان، مطور برمجيات",
      description:
        "حكاية عبدالله الشرعان مع البرمجة: من فضول طفل عن المواقع، إلى الألعاب والخدمات وإدارة فريق.",
      heading: "هلا، أنا عبدالله.",
      intro: "مطور وطالب. وهذي حكايتي مع البرمجة، أحكيها لك مثل ما صارت.",
      cta: "ودّك تشوف أعمالي على طول؟",
      chapters: [
        {
          drawing: "browser",
          title: "بدت بفضول",
          paragraphs: [
            "من وأنا صغير وعندي شغف أعرف شلون تنبني المواقع. ما كان يكفيني إني أتصفحها، كنت أبي أعرف وش اللي وراها.",
            "فتعلمت PHP، وبعدها Laravel، وصرت أبنيها بنفسي.",
          ],
        },
        {
          drawing: "chip",
          title: "بعدين طلعت من الشاشة",
          paragraphs: [
            "تعلمت Python عشان أتحكم بالقطع الإلكترونية. تكتب كود، وقطعة قدامك على الطاولة تسمع الكلام. شعور ثاني.",
          ],
        },
        {
          drawing: "cup",
          title: "ودخلت المسابقات",
          paragraphs: [
            "شاركت في مسابقات ودورات، وكل وحدة منها طلعت منها بشي جديد.",
          ],
        },
        {
          drawing: "controller",
          title: "ثم سويت لعبة",
          paragraphs: [
            "دخلت عالم صناعة الألعاب، وسويت لعبة صار لها مجتمع. وصلنا فوق ٧٠ لاعب في نفس الوقت.",
            "ودخّلت أكثر من ٣ آلاف ريال في مدة قصيرة.",
          ],
        },
        {
          drawing: "laptop",
          title: "وقّفت، ورجعت للمواقع",
          paragraphs: [
            "تركت مجال الألعاب وبديت أقدّم خدمات المواقع وأبيعها، يعني نفس الشي اللي بديت فيه وأنا صغير، بس هالمرة لناس يحتاجونه.",
            "وهذي دخّلت أكثر من ٥ آلاف ريال.",
          ],
        },
        {
          drawing: "team",
          title: "وجرّبت أكون المدير",
          paragraphs: [
            "أدرت فريق بسيط من المطورين ووزعت المهام بينهم، وأدرت متجر إلكتروني، ودخلت في التسويق والتجارة.",
            "وبين هذا كله مشاريع مدرسية ومشاريع شخصية، تعلمت منها الكثير.",
          ],
        },
      ],
      end: {
        title: "والحكاية ما خلصت",
        text: "للحين أتعلم وأبني. وبما إنك وصلت لآخر السلك، جرّب تضغط على اللمبة.",
        lamp: "اضغط اللمبة لتبديل الفاتح والداكن",
      },
    },
    projects: {
      title: "أعمالي | عبدالله الشرعان",
      description:
        "مشاريع عبدالله الشرعان: منصة رُشد، منصة اسأل معلمك، موقع جواز الوطن، منصة تقييم مواقع الطاقة الشمسية في الجوف، وموقع يومي، مع شهاداته في المجال.",
      heading: "أعمالي",
      intro: "أشياء بنيتها، وشهادات أخذتها في الطريق.",
      visit: "زيارة",
      items: [
        {
          logo: {
            light: "/logos/rushd-light.svg",
            dark: "/logos/rushd-dark.svg",
            width: 1102,
            height: 480,
          },
          name: "منصة رُشد",
          description:
            "محتار وش تتخصص؟ رُشد يبدأ معك من الشغل اللي تحبه، ويوريك مهاراته وشهاداته والتخصص والجامعة اللي توصلك له. 42 مهنة، و76 تخصصًا، و31 جامعة.",
          url: "rushd.abdullahz.dev",
        },
        {
          logo: {
            light: "/logos/ask-light.webp",
            dark: "/logos/ask-dark.webp",
            width: 1000,
            height: 208,
          },
          name: "منصة اسأل معلمك",
          description:
            "منتدى يطرح فيه الطلاب أسئلتهم ويرد عليها المعلمون والطلاب، مخصص لطلاب القدرات والتحصيلي.",
          note: "كانت منشورة، وحاليًا غير متاحة",
        },
        {
          drawing: "passport",
          name: "موقع جواز الوطن",
          description:
            "موقع فعالية لليوم الوطني. استكشف خمس محطات سعودية، تعرّف على حكاياتها، واجمع أختامها في جوازك.",
          url: "sa.abdullahz.dev",
        },
        {
          drawing: "solar",
          name: "منصة ذكية لتقييم المواقع المرشحة لمشاريع الطاقة الشمسية في منطقة الجوف",
          description:
            "يهدف مشروع JOUF SOLAR INTELLIGENCE إلى تطوير منصة رقمية تفاعلية تساعد على تقييم المواقع المرشحة لإنشاء مشاريع الطاقة الشمسية في منطقة الجوف، من خلال تحليل البيانات الجغرافية والمناخية، وتقديم نتائج واضحة تساعد على المقارنة بين المواقع واتخاذ قرارات أكثر استنارة.",
          note: "شاركت به في معرض الطاقة المتجددة",
        },
        {
          logo: {
            light: "/logos/yawmi.svg",
            dark: "/logos/yawmi.svg",
            width: 1102,
            height: 480,
          },
          name: "يومي",
          description:
            "موقعي الشخصي اللي أرتّب فيه يومي. بدل ما أتنقل بين كم تطبيق، جمعت في مكان واحد خطة مذاكرتي، وجدول تماريني، ومصاريفي، والفعاليات اللي ناوي أحضرها، ومعها إحصائيات توريني تقدمي.",
          note: "بنيته لنفسي، فالرابط يوقفك عند صفحة الدخول",
          url: "my.abdullahz.dev",
        },
      ],
      certsHeading: "شهادات في المجال",
      certs: [
        {
          issuer: "أكاديمية طويق",
          title: "إتمام مسار الناشئين لبرنامج مهارات المستقبل الرقمي",
          detail: "ديسمبر ٢٠٢٥، ٢٠ ساعة",
          image: "/certificates/tuwaiq.webp",
          width: 1600,
          height: 1236,
          alt: "شهادة إتمام ناشئ من أكاديمية طويق باسم عبدالله زياد الشرعان",
        },
        {
          issuer: "سدايا",
          title: "مفاهيم الذكاء الاصطناعي وتطبيقاته المتقدمة",
          detail: "سبتمبر ٢٠٢٥، ضمن مبادرة مليون سعودي للذكاء الاصطناعي",
          image: "/certificates/sdaia.webp",
          width: 1600,
          height: 1131,
          alt: "شهادة اجتياز من سدايا باسم عبدالله زياد خلف الشرعان",
          verify:
            "https://learn.samai.futurex.sa/mod/customcert/verify_certificate.php?code=4wqkyK5w3S&qrcode=1",
        },
      ],
      openCert: "افتح الشهادة بالحجم الكامل",
      verify: "تحقق من الشهادة",
    },
    contact: {
      heading: "عندك فكرة؟ كلّمني",
      text: "أسرع طريقة توصلني فيها هي الإيميل.",
    },
    notFound: {
      title: "الصفحة غير موجودة",
      text: "السلك مقطوع هنا. يمكن الرابط تغيّر أو انكتب غلط.",
      back: "ارجع للرئيسية",
    },
  },

  en: {
    name: "Abdullah Al-Sharaan",
    nav: {
      home: "My story",
      projects: "My work",
      label: "Main navigation",
      skip: "Skip to content",
    },
    switchLang: "العربية",
    theme: "Switch between light and dark",
    home: {
      title: "Abdullah Al-Sharaan, software developer",
      description:
        "How Abdullah Al-Sharaan got into code: from a kid curious about websites to games, client work and running a small team.",
      heading: "Hey, I’m Abdullah.",
      intro:
        "I’m a developer and a student. This is how I got into code, told the way it happened.",
      cta: "Rather skip to my work?",
      chapters: [
        {
          drawing: "browser",
          title: "It started with curiosity",
          paragraphs: [
            "Ever since I was little, I wanted to know how websites get built. Browsing them wasn’t enough. I wanted to see what was behind them.",
            "So I learned PHP, then Laravel, and started building my own.",
          ],
        },
        {
          drawing: "chip",
          title: "Then I left the screen",
          paragraphs: [
            "I picked up Python to control electronics. You write some code, and a part sitting on your desk does what you told it to. That’s a different feeling.",
          ],
        },
        {
          drawing: "cup",
          title: "I started competing",
          paragraphs: [
            "I joined competitions and took courses, and came out of each one with something new.",
          ],
        },
        {
          drawing: "controller",
          title: "Then I made a game",
          paragraphs: [
            "I got into game development and built a game that grew its own community. At one point, more than 70 people were playing at once.",
            "It brought in over 3,000 SAR in a short time.",
          ],
        },
        {
          drawing: "laptop",
          title: "I stopped, and went back to websites",
          paragraphs: [
            "I left games and started selling website services. It was the same thing I’d started with as a kid, only now for people who needed it.",
            "That brought in over 5,000 SAR.",
          ],
        },
        {
          drawing: "team",
          title: "I tried being the manager",
          paragraphs: [
            "I ran a small team of developers and handed out the tasks. I also ran an online store, and got into marketing and trade.",
            "In between came school projects and personal ones, and I learned a lot from them.",
          ],
        },
      ],
      end: {
        title: "The story isn’t over",
        text: "I’m still learning and still building. And since you’ve reached the end of the wire, try pressing the bulb.",
        lamp: "Press the bulb to switch between light and dark",
      },
    },
    projects: {
      title: "My work | Abdullah Al-Sharaan",
      description:
        "Projects by Abdullah Al-Sharaan: Rushd, Ask Your Teacher, the Homeland Passport, Jouf Solar Intelligence and Yawmi, plus his certificates.",
      heading: "My work",
      intro: "Things I’ve built, and certificates I picked up on the way.",
      visit: "Visit",
      items: [
        {
          logo: {
            light: "/logos/rushd-light.svg",
            dark: "/logos/rushd-dark.svg",
            width: 1102,
            height: 480,
          },
          name: "Rushd",
          description:
            "Not sure what to major in? Rushd starts with the job you’d love, then shows you its skills and certificates, and the major and university that get you there. 42 careers, 76 majors and 31 universities.",
          url: "rushd.abdullahz.dev",
        },
        {
          logo: {
            light: "/logos/ask-light.webp",
            dark: "/logos/ask-dark.webp",
            width: 1000,
            height: 208,
          },
          name: "Ask Your Teacher",
          description:
            "A forum where students post questions and teachers and other students answer them, made for students preparing for the Qudurat and Tahsili exams.",
          note: "Was live, currently offline",
        },
        {
          drawing: "passport",
          name: "Homeland Passport",
          description:
            "An event site for Saudi National Day. Explore five Saudi stops, learn their stories, and collect their stamps in your passport.",
          url: "sa.abdullahz.dev",
        },
        {
          drawing: "solar",
          name: "A smart platform for assessing candidate solar energy sites in Al-Jouf",
          description:
            "Jouf Solar Intelligence aims to be an interactive platform that helps assess candidate sites for solar projects in the Al-Jouf region. It analyzes geographic and climate data and presents clear results, so sites are easier to compare and decisions are better informed.",
          note: "Presented at the Renewable Energy Exhibition",
        },
        {
          logo: {
            light: "/logos/yawmi.svg",
            dark: "/logos/yawmi.svg",
            width: 1102,
            height: 480,
          },
          name: "Yawmi (My Day)",
          description:
            "My personal site for organizing my day. Instead of jumping between apps, I put my study plan, workout schedule, spending and the events I plan to attend in one place, with stats that show my progress.",
          note: "I built it for myself, so the link stops at the sign-in page",
          url: "my.abdullahz.dev",
        },
      ],
      certsHeading: "Certificates",
      certs: [
        {
          issuer: "Tuwaiq Academy",
          title: "Junior track, Future Digital Skills program",
          detail: "December 2025, 20 hours",
          image: "/certificates/tuwaiq.webp",
          width: 1600,
          height: 1236,
          alt: "Tuwaiq Academy certificate of junior completion for Abdullah Al-Sharaan",
        },
        {
          issuer: "SDAIA",
          title: "Artificial Intelligence Concepts and Advanced Applications",
          detail: "September 2025, part of the One Million Saudis in AI initiative",
          image: "/certificates/sdaia.webp",
          width: 1600,
          height: 1131,
          alt: "SDAIA certificate of achievement for Abdullah Al-Sharaan",
          verify:
            "https://learn.samai.futurex.sa/mod/customcert/verify_certificate.php?code=4wqkyK5w3S&qrcode=1",
        },
      ],
      openCert: "Open the full-size certificate",
      verify: "Verify certificate",
    },
    contact: {
      heading: "Got an idea? Talk to me",
      text: "Email is the quickest way to reach me.",
    },
    notFound: {
      title: "Page not found",
      text: "The wire is cut here. The link may have changed or been mistyped.",
      back: "Back to the start",
    },
  },
};

/** Site path for a page in a given language. */
export const path = (lang: Lang, page: "home" | "projects") => {
  const base = lang === "en" ? "/en/" : "/";
  return page === "home" ? base : `${base}projects/`;
};
