"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpLeft,
  BookOpenCheck,
  Camera,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Facebook,
  Globe2,
  HeartHandshake,
  Languages,
  Menu,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  UsersRound,
  X,
  type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

const FORM_LINK =
  "https://docs.google.com/forms/d/e/1FAIpQLScfJ22oah9RIVzKE4KVuNnpC-5qYJodRvrcqXUUWLCLkdmuHQ/viewform?usp=dialog";
const WHATSAPP_LINK = "https://wa.me/201064538334";
const FACEBOOK_LINK = "https://www.facebook.com/profile.php?id=100093589384827";
const BRAND_LOGO_SRC = "/assets/resalaa-new-logo.jpg";
const HERO_IMAGE_SRC = "/generated/resalaa-hero-strong.webp";
const TEAMWORK_IMAGE_SRC = "/generated/resalaa-teamwork-strong.webp";
const ACTIVITY_IMAGE_SRC = "/generated/resalaa-activity-strong.webp";
const GALLERY_IMAGES = [HERO_IMAGE_SRC, TEAMWORK_IMAGE_SRC, ACTIVITY_IMAGE_SRC];

type Locale = "ar" | "en";
type Theme = "dark" | "light";

type StoryCard = {
  icon: LucideIcon;
  title: string;
  text: string;
};

type Committee = {
  icon: LucideIcon;
  title: string;
  kicker: string;
  text: string;
  imagePosition: string;
  layout: "hero" | "tall" | "wide" | "compact";
  points: string[];
};

type Stat = {
  value: number;
  label: string;
  suffix: string;
};

const copy = {
  ar: {
    dir: "rtl" as const,
    brand: "دروس تقوية مصر الجديدة",
    subBrand: "جمعية رسالة للأعمال الخيرية",
    nav: [
      { label: "الرئيسية", href: "#home" },
      { label: "القصة", href: "#story" },
      { label: "الأثر", href: "#impact" },
      { label: "اللجان", href: "#committees" },
      { label: "الصور", href: "#gallery" },
      { label: "انضم لنا", href: "#contact" }
    ],
    join: "انضم الآن",
    contact: "تواصل مباشر",
    directContact: "راسلنا الآن",
    menu: "القائمة",
    heroKicker: "Resala Heliopolis Impact Experience",
    heroTitle: "مش مجرد تطوع... دي تجربة هتغيّرك فعلًا",
    heroText:
      "وسط فريق رسالة، هتتعلم، وتساعد، وتعيش تجربة فيها تعليم ومسؤولية وناس بتكمل بعض علشان تسيب أثر حقيقي في حياة الطلاب.",
    heroQuote: "كل مجهود بيتعمل هنا بيفرق في حياة طالب محتاج فرصة ودعم.",
    heroMicro: ["تعليم", "مسؤولية", "انتماء"],
    storyEyebrow: "التجربة",
    storyTitle: "مكان منظم بروح قريبة من الناس",
    storyText:
      "بنشتغل على تجربة تجمع بين التطور الشخصي والعمل التطوعي الهادف، وكل تفصيلة فيها معمولة علشان الطالب يحس بالدعم والمتطوع يحس بقيمة دوره.",
    statsEyebrow: "الأثر",
    statsTitle: "أرقام بتتحرك لأن وراها ناس ومجهود حقيقي",
    statsText:
      "كل رقم هنا بيعبر عن يوم اتنظم، حصة اتشرحت، طالب اتشجع، ومتطوع اختار يكون جزء من أثر طيب.",
    committeesEyebrow: "اللجان",
    committeesTitle: "نظام واضح... وفريق كل جزء فيه بيكمل التاني",
    committeesText:
      "اللجان هي قلب التجربة. كل لجنة لها دور محدد، وكل دور بيتجمع في صورة واحدة: تجربة تعليمية منظمة ومحترمة للطلاب والمتطوعين.",
    galleryEyebrow: "روح المكان",
    galleryTitle: "لحظات فيها حياة، حركة، وناس بتساعد بصدق",
    galleryText:
      "التجربة مش في الكلام بس؛ في النظرة، في شرح بسيط، في تنظيم هادئ، وفي فريق حاضر وقت ما الطالب يحتاج دعم.",
    finalEyebrow: "ابدأ الرحلة",
    finalTitle: "لو حاسس إنك عايز تكون جزء من أثر حقيقي، مكانك موجود.",
    finalText:
      "التطوع هنا مش مجرد مسؤولية، لكنه تجربة مليانة تفاصيل حلوة وناس تفرق فعلًا. خطوة واحدة ممكن تفتح لك باب تجربة تتعلم منها وتضيف فيها.",
    footerText: "تجربة تطوعية تعليمية تابعة لجمعية رسالة للأعمال الخيرية - فرع مصر الجديدة.",
    loaderText: "بنحضّر التجربة",
    themeLabel: "تبديل الثيم",
    languageLabel: "تغيير اللغة"
  },
  en: {
    dir: "ltr" as const,
    brand: "Resala Heliopolis Classes",
    subBrand: "Resala Charity Organization",
    nav: [
      { label: "Home", href: "#home" },
      { label: "Story", href: "#story" },
      { label: "Impact", href: "#impact" },
      { label: "Committees", href: "#committees" },
      { label: "Gallery", href: "#gallery" },
      { label: "Join", href: "#contact" }
    ],
    join: "Join Us",
    contact: "Direct Contact",
    directContact: "Message Us",
    menu: "Menu",
    heroKicker: "Resala Heliopolis Impact Experience",
    heroTitle: "Not just volunteering. A meaningful experience that changes you.",
    heroText:
      "With Resala, you learn, support, and grow inside a team built around education, responsibility, and real care for students.",
    heroQuote: "Every effort here can make a student feel supported, seen, and ready to continue.",
    heroMicro: ["Education", "Care", "Belonging"],
    storyEyebrow: "The Experience",
    storyTitle: "Organized work with a human heartbeat",
    storyText:
      "We create a volunteering experience where personal growth meets purposeful service, so students feel supported and volunteers feel the value of their role.",
    statsEyebrow: "Impact",
    statsTitle: "Numbers that move because people stand behind them",
    statsText:
      "Every number reflects a prepared day, a delivered lesson, a supported student, and a volunteer who chose to add something good.",
    committeesEyebrow: "Committees",
    committeesTitle: "A clear system where every role completes the picture",
    committeesText:
      "Committees are the engine of the experience. Each team owns a clear responsibility, and together they create a respected educational journey.",
    galleryEyebrow: "The Atmosphere",
    galleryTitle: "Moments full of movement, warmth, and sincere support",
    galleryText:
      "The experience lives in small details: a simple explanation, calm organization, warm teamwork, and people showing up when support matters.",
    finalEyebrow: "Start Here",
    finalTitle: "If you want to be part of real impact, there is a place for you.",
    finalText:
      "Volunteering here is not only a responsibility. It is a human experience full of learning, people, and small moments that matter.",
    footerText: "An educational volunteering experience by Resala Charity Organization - Heliopolis branch.",
    loaderText: "Preparing the experience",
    themeLabel: "Switch theme",
    languageLabel: "Change language"
  }
};

const storyCards: Record<Locale, StoryCard[]> = {
  ar: [
    {
      icon: HeartHandshake,
      title: "ناس بتكمل بعض",
      text: "كل متطوع بيضيف بطريقته، وكل دور صغير بيبقى جزء من تجربة أكبر للطلاب والفريق."
    },
    {
      icon: BookOpenCheck,
      title: "تعليم له أثر",
      text: "الدروس هدفها دعم الطالب علميًا ونفسيًا، وخلق مساحة آمنة تساعده يكمل بثقة."
    },
    {
      icon: UsersRound,
      title: "نظام يحافظ على الروح",
      text: "الشغل منظم، بس الروح إنسانية؛ علشان اليوم يمشي بسلاسة من غير ما يفقد دفئه."
    }
  ],
  en: [
    {
      icon: HeartHandshake,
      title: "People who complete each other",
      text: "Every volunteer adds something personal, and every small role becomes part of a bigger student experience."
    },
    {
      icon: BookOpenCheck,
      title: "Education with impact",
      text: "The classes support students academically and emotionally, giving them a safe space to continue with confidence."
    },
    {
      icon: UsersRound,
      title: "Structure with a human spirit",
      text: "The work is organized, but never cold; every detail is designed to keep the day smooth and warm."
    }
  ]
};

const stats: Record<Locale, Stat[]> = {
  ar: [
    { value: 5000, suffix: "+", label: "طالب استفاد" },
    { value: 120, suffix: "+", label: "متطوع مشارك" },
    { value: 15, suffix: "+", label: "جامعة ومدرسة" },
    { value: 10, suffix: "+", label: "سنوات من العطاء" }
  ],
  en: [
    { value: 5000, suffix: "+", label: "Supported students" },
    { value: 120, suffix: "+", label: "Active volunteers" },
    { value: 15, suffix: "+", label: "Schools and universities" },
    { value: 10, suffix: "+", label: "Years of giving" }
  ]
};

const committees: Record<Locale, Committee[]> = {
  ar: [
    {
      icon: Camera,
      title: "لجنة السوشيال ميديا",
      kicker: "الصورة التي تحفظ الروح",
      text: "نصنع الذكريات، ونوثق لحظات الفرح والتأثير بصور وفيديوهات تنقل المشاعر بصدق.",
      imagePosition: "45% center",
      layout: "hero",
      points: [
        "فريق التصوير والمونتاج يوثق اللحظات الحقيقية داخل الفعاليات.",
        "فريق التصميم والكتابة يصنع هوية لكل فعالية بمحتوى يليق بها."
      ]
    },
    {
      icon: ClipboardCheck,
      title: "لجنة التنظيم",
      kicker: "هدوء اليوم يبدأ من التفاصيل",
      text: "تنظيم القاعات، استقبال الطلاب والمدرسين، متابعة الحضور، والتنسيق قبل كل حصة لضمان تجربة سلسة.",
      imagePosition: "50% center",
      layout: "tall",
      points: [
        "الفريق الميداني يدير الحركة وتجهيز الأماكن.",
        "فريق المتابعة ينسق المواعيد ويرد على الاستفسارات."
      ]
    },
    {
      icon: Sparkles,
      title: "اللجنة الترفيهية والسلوكية",
      kicker: "تعليم فيه راحة وطاقة",
      text: "نساعد الطلاب على بناء شخصية متوازنة، ونضيف أنشطة ومسابقات وهدايا تخلّي العام الدراسي أخف وأجمل.",
      imagePosition: "50% center",
      layout: "wide",
      points: [
        "دعم نفسي ومساحة آمنة ومريحة للجميع.",
        "أنشطة ممتعة لتجديد طاقة الطلاب والمتطوعين."
      ]
    },
    {
      icon: UsersRound,
      title: "لجنة الموارد البشرية HR",
      kicker: "اختيار، دعم، واحتواء",
      text: "اختيار المتطوعين بعناية، تعريف كل شخص بدوره، وتوفير احتياجات الفعاليات والأنشطة الخاصة بالفريق.",
      imagePosition: "66% center",
      layout: "compact",
      points: [
        "بناء فريق متعاون وفعّال.",
        "توجيه واضح ودعم مستمر للمتطوعين."
      ]
    }
  ],
  en: [
    {
      icon: Camera,
      title: "Social Media Committee",
      kicker: "Capturing the soul of every moment",
      text: "We preserve memories through photography, editing, design, and writing that communicate the feeling behind every event.",
      imagePosition: "45% center",
      layout: "hero",
      points: ["Photo and video teams capture real moments.", "Design and writing teams build a unique identity for every event."]
    },
    {
      icon: ClipboardCheck,
      title: "Organization Committee",
      kicker: "Calm days begin with details",
      text: "Room setup, welcoming students and teachers, attendance follow-up, and pre-class coordination keep the experience smooth.",
      imagePosition: "50% center",
      layout: "tall",
      points: ["Offline teams manage movement and setup.", "Online teams confirm schedules and answer questions."]
    },
    {
      icon: Sparkles,
      title: "Behavioral and Activities Committee",
      kicker: "Learning with comfort and energy",
      text: "We support balanced student growth and create activities, competitions, and rewards that make the year warmer.",
      imagePosition: "50% center",
      layout: "wide",
      points: ["Psychological safety and respectful support.", "Activities that renew student and volunteer energy."]
    },
    {
      icon: UsersRound,
      title: "Human Resources Committee",
      kicker: "Selection, support, and care",
      text: "We select volunteers carefully, clarify roles, and provide logistical support for events and team activities.",
      imagePosition: "66% center",
      layout: "compact",
      points: ["Building a cooperative, effective team.", "Clear guidance and continuous support."]
    }
  ]
};

const gallery: Record<Locale, Array<{ title: string; text: string; position: string }>> = {
  ar: [
    { title: "شرح قريب", text: "متطوع يشرح بهدوء وطالب بيحاول يكمل بثقة.", position: "0% center" },
    { title: "تنظيم اليوم", text: "تفاصيل صغيرة بتخلّي المكان واضح ومريح.", position: "18% center" },
    { title: "ميديا ورسالة", text: "حكايات بتتوثق علشان تفضل بروحها.", position: "42% center" },
    { title: "أنشطة وفرحة", text: "طاقة بتتجدد وسط الطلاب والمتطوعين.", position: "63% center" },
    { title: "تقدير ومكافأة", text: "كل مجهود يستحق لحظة تقدير.", position: "82% center" },
    { title: "فريق واحد", text: "كل لجنة بتكمل التانية علشان الصورة تطلع كاملة.", position: "100% center" }
  ],
  en: [
    { title: "Close Support", text: "A calm explanation that helps a student continue.", position: "0% center" },
    { title: "Organized Days", text: "Small details make the space clear and comfortable.", position: "18% center" },
    { title: "Media With Meaning", text: "Stories documented with their feeling intact.", position: "42% center" },
    { title: "Energy and Joy", text: "Activities that renew students and volunteers.", position: "63% center" },
    { title: "Recognition", text: "Every effort deserves a thoughtful moment.", position: "82% center" },
    { title: "One Team", text: "Every committee completes the bigger picture.", position: "100% center" }
  ]
};

export function ResalaaLanding() {
  const [locale, setLocale] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[locale];

  useSmoothExperience();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = t.dir;
    document.documentElement.dataset.theme = theme;
  }, [locale, t.dir, theme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const context = useMemo(() => ({ t, locale, theme, setLocale, setTheme, menuOpen, setMenuOpen }), [t, locale, theme, menuOpen]);

  return (
    <main
      className="site-shell relative isolate min-h-screen overflow-x-clip text-[color:var(--text-primary)]"
      data-theme={theme}
      dir={t.dir}
    >
      <CinematicLoader text={t.loaderText} />
      <CustomCursor />
      <ScrollProgress />
      <AmbientStage />
      <Navbar {...context} />
      <MobileMenu {...context} />
      <Hero locale={locale} t={t} />
      <StorySection locale={locale} t={t} />
      <ImpactSection locale={locale} t={t} />
      <CommitteesSection locale={locale} t={t} />
      <GallerySection locale={locale} t={t} />
      <FinalCTA t={t} />
      <Footer t={t} locale={locale} />
      <BottomActionDock t={t} />
    </main>
  );
}

function Navbar({
  t,
  locale,
  theme,
  setLocale,
  setTheme,
  setMenuOpen
}: {
  t: (typeof copy)[Locale];
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label={t.menu}
        className={cn(
          "app-nav mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4",
          scrolled ? "nav-glass shadow-cinematic" : "border-transparent bg-transparent"
        )}
      >
        <a href="#home" className="group flex min-w-0 items-center gap-3 rounded-full focus-ring" data-cursor="link">
          <BrandLogo className="h-11 w-11 sm:h-12 sm:w-12" priority />
          <span className="nav-brand-copy min-w-0 leading-tight">
            <span className="block truncate text-sm font-black sm:text-base">{t.brand}</span>
            <span className="block truncate text-[0.68rem] font-bold text-[color:var(--text-soft)] sm:text-xs">{t.subBrand}</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-extrabold text-[color:var(--text-soft)] transition hover:bg-[color:var(--glass-soft)] hover:text-[color:var(--text-primary)] focus-ring"
              data-cursor="link"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions flex shrink-0 items-center gap-2">
          <IconAction
            href={FACEBOOK_LINK}
            label="Facebook"
            icon={Facebook}
            className="hidden sm:flex"
          />
          <ThemeToggle label={t.themeLabel} theme={theme} setTheme={setTheme} />
          <LanguageToggle label={t.languageLabel} locale={locale} setLocale={setLocale} />
          <CTAButton href={FORM_LINK} className="hidden md:inline-flex" targetBlank>
            {t.join}
            <ArrowUpLeft className="h-4 w-4" />
          </CTAButton>
          <button
            type="button"
            aria-label={t.menu}
            onClick={() => setMenuOpen(true)}
            className="interactive-icon flex xl:hidden"
            data-cursor="button"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}

function MobileMenu({
  t,
  locale,
  theme,
  setLocale,
  setTheme,
  menuOpen,
  setMenuOpen
}: {
  t: (typeof copy)[Locale];
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  return (
    <motion.div
      initial={false}
      animate={menuOpen ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mobile-menu-layer fixed inset-0 z-[80] p-3 backdrop-blur-2xl xl:hidden"
      aria-hidden={!menuOpen}
    >
      <motion.div
        initial={false}
        animate={menuOpen ? { y: 0, scale: 1 } : { y: 20, scale: 0.98 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel flex h-full flex-col overflow-hidden rounded-[2rem] p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <a href="#home" onClick={() => setMenuOpen(false)} className="flex min-w-0 items-center gap-3 focus-ring">
            <BrandLogo className="h-12 w-12" />
            <span className="min-w-0">
              <span className="block truncate text-base font-black">{t.brand}</span>
              <span className="block truncate text-xs font-bold text-[color:var(--text-soft)]">{t.subBrand}</span>
            </span>
          </a>
          <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="interactive-icon">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-12 flex flex-1 flex-col justify-center gap-2">
          {t.nav.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              initial={false}
              animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.38, delay: menuOpen ? index * 0.045 : 0 }}
              className="group rounded-[1.5rem] border border-[color:var(--border-soft)] bg-[color:var(--glass-soft)] px-5 py-4 text-2xl font-black transition hover:translate-x-1 hover:bg-[color:var(--glass-strong)] focus-ring"
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="glass-control">
            {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            {theme === "dark" ? "Dark" : "Light"}
          </button>
          <button type="button" onClick={() => setLocale(locale === "ar" ? "en" : "ar")} className="glass-control">
            <Languages className="h-4 w-4" />
            {locale === "ar" ? "English" : "العربية"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Hero({ locale, t }: { locale: Locale; t: (typeof copy)[Locale] }) {
  return (
    <section id="home" className="hero-section relative min-h-screen overflow-hidden px-3 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10">
      <Image
        src={HERO_IMAGE_SRC}
        alt={locale === "ar" ? "لحظات تطوعية وتعليمية من فريق رسالة" : "Volunteer and education moments from Resala"}
        fill
        priority
        fetchPriority="high"
        decoding="async"
        sizes="100vw"
        className="image-treatment parallax-soft object-cover"
        style={{ objectPosition: locale === "ar" ? "42% center" : "36% center" }}
      />
      <ImageToneOverlay />
      <div className="hero-photo-shade absolute inset-0" />
      <div className="hero-field parallax-soft" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl items-center">
        <MotionReveal className="max-w-4xl">
          <div className="hero-kicker inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 py-2 text-xs font-extrabold text-white/78 shadow-cinematic backdrop-blur-xl sm:text-sm">
            <Sparkles className="h-4 w-4 text-[color:var(--accent-hot)]" />
            <span className="truncate">{t.heroKicker}</span>
          </div>
          <h1 className="hero-title mt-7 max-w-5xl text-balance text-[clamp(2.55rem,13vw,6.4rem)] font-black leading-[1.03] tracking-normal text-white">
            {t.heroTitle}
          </h1>
          <p className="hero-lead mt-6 max-w-2xl text-base font-semibold leading-8 text-white/76 sm:text-xl sm:leading-9">
            {t.heroText}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href={FORM_LINK} size="lg" targetBlank>
              {t.join}
              <ArrowUpLeft className="h-5 w-5" />
            </CTAButton>
            <CTAButton href={WHATSAPP_LINK} size="lg" variant="secondary" targetBlank>
              <MessageCircle className="h-5 w-5" />
              {t.contact}
            </CTAButton>
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-2 sm:gap-3">
            {t.heroMicro.map((item) => (
              <div key={item} className="hero-chip glass-chip text-white/76">
                {item}
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>

      <MotionReveal delay={0.18} className="hero-quote-wrap absolute inset-x-3 bottom-5 z-20 mx-auto max-w-7xl sm:inset-x-6 lg:inset-x-10">
        <div className="hero-quote max-w-md rounded-[1.7rem] border border-white/15 bg-black/25 p-5 text-white shadow-cinematic backdrop-blur-2xl">
          <div className="flex items-start gap-3">
            <BrandLogo className="mt-1 h-11 w-11" />
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-[color:var(--accent-hot)]">Resala</p>
              <p className="mt-2 text-lg font-black leading-snug">{t.heroQuote}</p>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}

function StorySection({ locale, t }: { locale: Locale; t: (typeof copy)[Locale] }) {
  return (
    <SectionWrapper id="story" eyebrow={t.storyEyebrow} title={t.storyTitle} text={t.storyText}>
      <div className="grid gap-4 md:grid-cols-3">
        {storyCards[locale].map((item, index) => (
          <PremiumCard key={item.title} delay={index * 0.08}>
            <div className="icon-tile">
              <item.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-2xl font-black leading-tight">{item.title}</h3>
            <p className="mt-4 text-base font-semibold leading-8 text-[color:var(--text-muted)]">{item.text}</p>
          </PremiumCard>
        ))}
      </div>
    </SectionWrapper>
  );
}

function ImpactSection({ locale, t }: { locale: Locale; t: (typeof copy)[Locale] }) {
  return (
    <section id="impact" className="lazy-section relative px-3 py-20 sm:px-6 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <SectionHeading eyebrow={t.statsEyebrow} title={t.statsTitle} text={t.statsText} />
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats[locale].map((stat, index) => (
              <StatsCard key={stat.label} {...stat} locale={locale} delay={index * 0.06} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CommitteesSection({ locale, t }: { locale: Locale; t: (typeof copy)[Locale] }) {
  return (
    <SectionWrapper id="committees" eyebrow={t.committeesEyebrow} title={t.committeesTitle} text={t.committeesText}>
      <div className="grid auto-rows-[minmax(18rem,auto)] gap-4 lg:grid-cols-6">
        {committees[locale].map((committee, index) => (
          <CommitteeCard key={committee.title} committee={committee} delay={index * 0.07} />
        ))}
      </div>
    </SectionWrapper>
  );
}

function GallerySection({ locale, t }: { locale: Locale; t: (typeof copy)[Locale] }) {
  const items = gallery[locale];
  const loopedItems = useMemo(() => [...items, ...items, ...items], [items]);

  return (
    <section id="gallery" className="lazy-section relative overflow-hidden px-3 py-20 sm:px-6 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.galleryEyebrow} title={t.galleryTitle} text={t.galleryText} />
      </div>
      <div className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-track flex w-max gap-4" dir="ltr">
          {loopedItems.map((item, index) => (
            <article key={`${item.title}-${index}`} dir={locale === "ar" ? "rtl" : "ltr"} className="image-card group h-[22rem] w-[18rem] shrink-0 sm:h-[27rem] sm:w-[26rem]">
              <Image
                src={GALLERY_IMAGES[index % GALLERY_IMAGES.length]}
                alt={item.title}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 288px, 416px"
                className="image-treatment object-cover transition duration-700 group-hover:scale-105"
                style={{ objectPosition: item.position }}
              />
              <ImageToneOverlay />
              <div className="gallery-card-shade absolute inset-0" />
              <div className="absolute inset-x-5 bottom-5">
                <h3 className="text-2xl font-black">{item.title}</h3>
                <p className="mt-2 text-sm font-bold leading-6 text-white/70">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ t }: { t: (typeof copy)[Locale] }) {
  return (
    <section id="contact" className="lazy-section relative px-3 py-24 sm:px-6 sm:py-32 lg:px-10">
      <MotionReveal className="mx-auto max-w-5xl text-center">
        <div className="final-panel relative overflow-hidden rounded-[2rem] border border-[color:var(--border-soft)] p-6 shadow-cinematic sm:p-12">
          <p className="text-sm font-black text-[color:var(--accent-hot)]">{t.finalEyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-balance text-3xl font-black leading-tight sm:text-6xl">{t.finalTitle}</h2>
          <p className="mx-auto mt-6 max-w-3xl text-base font-semibold leading-8 text-[color:var(--text-muted)] sm:text-lg sm:leading-9">
            {t.finalText}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <CTAButton href={FORM_LINK} size="lg" targetBlank>
              {t.join}
              <ArrowUpLeft className="h-5 w-5" />
            </CTAButton>
            <CTAButton href={WHATSAPP_LINK} size="lg" variant="secondary" targetBlank>
              <MessageCircle className="h-5 w-5" />
              {t.contact}
            </CTAButton>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}

function Footer({ t, locale }: { t: (typeof copy)[Locale]; locale: Locale }) {
  return (
    <footer className="relative border-t border-[color:var(--border-soft)] px-3 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-center md:flex-row md:items-center md:justify-between md:text-start">
        <div className="flex items-center justify-center gap-3 md:justify-start">
          <BrandLogo className="h-14 w-14" />
          <div>
            <p className="text-lg font-black">{t.brand}</p>
            <p className="text-sm font-bold text-[color:var(--text-soft)]">{t.footerText}</p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <IconAction href={FACEBOOK_LINK} label="Facebook" icon={Facebook} />
          <IconAction href={WHATSAPP_LINK} label={t.directContact} icon={MessageCircle} />
        </div>
        <p className="text-sm font-bold text-[color:var(--text-soft)]">
          {locale === "ar" ? "© 2026 جميع الحقوق محفوظة" : "© 2026 All rights reserved"}
        </p>
      </div>
    </footer>
  );
}

function SectionWrapper({
  id,
  eyebrow,
  title,
  text,
  children
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="lazy-section relative px-3 py-20 sm:px-6 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={eyebrow} title={title} text={text} />
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <MotionReveal className="max-w-3xl">
      <p className="text-sm font-black text-[color:var(--accent-hot)]">{eyebrow}</p>
      <h2 className="mt-4 text-balance text-3xl font-black leading-tight sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base font-semibold leading-8 text-[color:var(--text-muted)] sm:text-lg sm:leading-9">{text}</p>
    </MotionReveal>
  );
}

function PremiumCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <MotionReveal delay={delay} className="h-full">
      <article className="premium-card group h-full p-5 sm:p-7" data-cursor="card">
        <div className="card-light" />
        <div className="relative z-10">{children}</div>
      </article>
    </MotionReveal>
  );
}

function CommitteeCard({ committee, delay }: { committee: Committee; delay: number }) {
  const bentoClass = {
    hero: "lg:col-span-3 lg:row-span-2",
    tall: "lg:col-span-3 lg:row-span-2",
    wide: "lg:col-span-4",
    compact: "lg:col-span-2"
  }[committee.layout];

  return (
    <MotionReveal delay={delay} className={cn("h-full", bentoClass)}>
      <article className="bento-card group" data-cursor="card">
        <Image
          src={committee.layout === "hero" ? HERO_IMAGE_SRC : committee.layout === "tall" ? TEAMWORK_IMAGE_SRC : ACTIVITY_IMAGE_SRC}
          alt={committee.title}
          fill
          loading="lazy"
          decoding="async"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="image-treatment object-cover transition duration-700 group-hover:scale-105"
          style={{ objectPosition: committee.imagePosition }}
        />
        <ImageToneOverlay />
        <div className="bento-card-shade absolute inset-0" />
        <div className="absolute inset-x-4 bottom-4 z-10 sm:inset-x-6 sm:bottom-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="icon-tile h-11 w-11">
              <committee.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-black text-[color:var(--accent-hot)]">{committee.kicker}</p>
              <h3 className="mt-1 text-2xl font-black leading-tight">{committee.title}</h3>
            </div>
          </div>
          <p className="max-w-2xl text-sm font-semibold leading-7 text-white/74 sm:text-base">{committee.text}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {committee.points.map((point) => (
              <div key={point} className="flex gap-2 rounded-2xl border border-white/10 bg-black/20 p-3 text-sm font-bold leading-6 text-white/72 backdrop-blur-md">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[color:var(--accent-hot)]" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </article>
    </MotionReveal>
  );
}

function StatsCard({
  value,
  suffix,
  label,
  locale,
  delay
}: {
  value: number;
  suffix: string;
  label: string;
  locale: Locale;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const displayValue = useCountUp(ref, value);

  return (
    <MotionReveal delay={delay}>
      <div ref={ref} className="stat-card group" data-cursor="card">
        <div className="text-4xl font-black tracking-normal sm:text-6xl">
          {locale === "ar" ? suffix : ""}
          {displayValue.toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}
          {locale === "en" ? suffix : ""}
        </div>
        <p className="mt-3 text-sm font-extrabold leading-6 text-[color:var(--text-soft)] sm:text-base">{label}</p>
      </div>
    </MotionReveal>
  );
}

function BottomActionDock({ t }: { t: (typeof copy)[Locale] }) {
  return (
    <div className="mobile-dock-wrap fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:hidden">
      <div className="dock-shell">
        <a
          href={FORM_LINK}
          target="_blank"
          rel="noreferrer"
          className="dock-action"
        >
          <ArrowUpLeft className="h-4 w-4" />
          {t.join}
        </a>
        <a
          href={FACEBOOK_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="dock-main"
          data-cursor="link"
        >
          <Facebook className="h-5 w-5" />
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="dock-action"
        >
          <MessageCircle className="h-4 w-4" />
          {t.contact}
        </a>
      </div>
    </div>
  );
}

function CTAButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  targetBlank = false
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "default" | "lg";
  className?: string;
  targetBlank?: boolean;
}) {
  return (
    <a
      href={href}
      target={targetBlank ? "_blank" : undefined}
      rel={targetBlank ? "noreferrer" : undefined}
      className={cn("premium-button group focus-ring", variant === "secondary" && "premium-button-secondary", size === "lg" && "premium-button-lg", className)}
      data-cursor="button"
    >
      <span className="button-shimmer" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </a>
  );
}

function IconAction({
  href,
  label,
  icon: Icon,
  className
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={cn("interactive-icon", className)} data-cursor="button">
      <Icon className="h-5 w-5" />
    </a>
  );
}

function ThemeToggle({ label, theme, setTheme }: { label: string; theme: Theme; setTheme: (theme: Theme) => void }) {
  return (
    <button type="button" aria-label={label} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="interactive-icon" data-cursor="button">
      {theme === "dark" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </button>
  );
}

function LanguageToggle({ label, locale, setLocale }: { label: string; locale: Locale; setLocale: (locale: Locale) => void }) {
  return (
    <button type="button" aria-label={label} onClick={() => setLocale(locale === "ar" ? "en" : "ar")} className="language-toggle" data-cursor="button">
      <Globe2 className="h-4 w-4" />
      <span>{locale === "ar" ? "EN" : "AR"}</span>
      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
    </button>
  );
}

function BrandLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn("relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-cinematic", className)}>
      <Image
        src={BRAND_LOGO_SRC}
        alt="شعار نشاط دروس التقوية - جمعية رسالة للأعمال الخيرية فرع مصر الجديدة"
        fill
        decoding="async"
        sizes="80px"
        className="object-contain p-1"
        priority={priority}
      />
    </span>
  );
}

function ImageToneOverlay() {
  return <span className="pointer-events-none absolute inset-0 image-tone-overlay" aria-hidden="true" />;
}

function AmbientStage() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[color:var(--bg-deep)]" />
      <div className="ambient-wash ambient-wash-one" />
      <div className="ambient-wash ambient-wash-two" />
      <div className="ambient-wash ambient-wash-three" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.09),transparent_38rem)] opacity-[var(--top-light-opacity)]" />
      <div className="noise-layer" />
    </div>
  );
}

function CinematicLoader({ text }: { text: string }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      setDone(true);
      return;
    }

    let frame = 0;
    const started = performance.now();
    const duration = 520;

    const tick = (time: number) => {
      const next = Math.min(((time - started) / duration) * 100, 100);
      setProgress(Math.round(next));
      if (next < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setDone(true), 120);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [shouldReduceMotion]);

  return (
    <motion.div
      initial={false}
      animate={done ? { opacity: 0, pointerEvents: "none" } : { opacity: 1, pointerEvents: "auto" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] grid place-items-center bg-[#050816]"
    >
      <div className="loader-glow" />
      <div className="relative z-10 flex flex-col items-center">
        <BrandLogo className="h-24 w-24" priority />
        <p className="mt-6 text-sm font-black tracking-[0.28em] text-white/70">{text}</p>
        <div className="mt-5 h-1 w-56 overflow-hidden rounded-full bg-white/10">
          <div className="progress-fill h-full rounded-full" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-3 text-xs font-black text-white/45">{progress}%</p>
      </div>
    </motion.div>
  );
}

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let frame = 0;

    const move = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest("[data-cursor]");
      cursor.dataset.active = interactive ? "true" : "false";
    };

    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [shouldReduceMotion]);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />;
}

function MotionReveal({
  children,
  className,
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28, filter: "blur(12px)" }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const progress = height > 0 ? window.scrollY / height : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fixed left-0 top-0 z-[90] h-1 w-full bg-white/5" aria-hidden="true">
      <div ref={progressRef} className="progress-fill h-full origin-left scale-x-0" />
    </div>
  );
}

function useCountUp(ref: RefObject<HTMLElement | null>, end: number) {
  const [value, setValue] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (shouldReduceMotion) {
      setValue(end);
      return;
    }

    let frame = 0;
    let didRun = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || didRun) return;
        didRun = true;

        const duration = 1300;
        let startTime = 0;

        const tick = (time: number) => {
          if (!startTime) startTime = time;
          const progress = Math.min((time - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(end * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(element);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [end, ref, shouldReduceMotion]);

  return value;
}

function useSmoothExperience() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (window.matchMedia("(pointer: coarse), (max-width: 768px)").matches) return;

    const lenis = new Lenis({
      duration: 0.86,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.12
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (window.matchMedia("(pointer: coarse), (max-width: 768px)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".parallax-soft").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -4 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6
            }
          }
        );
      });
    });

    return () => context.revert();
  }, [shouldReduceMotion]);
}
