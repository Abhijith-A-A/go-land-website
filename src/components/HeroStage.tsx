import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BrandOnDark } from './Brand';
import { LinkButton } from './ui/Button';
import {
  EASE_OUT,
  GoldenMotes,
  KineticHeadline,
  MagneticWrap,
  SPRING_UI,
  SplitButton,
} from './ui/Motion';
import { galleryPhotos, venuePhotos } from '../data/photos';
import { siteConfig } from '../data/siteConfig';
import type { PageId } from '../data/nav';

interface HeroStageProps {
  lang: 'en' | 'he';
  motionPaused: boolean;
  onNavigate: (page: PageId) => void;
}

type SceneId = 'bowling' | 'laser-tag' | 'vr' | 'parties';

export function HeroStage({ lang, motionPaused, onNavigate }: HeroStageProps) {
  const reduce = useReducedMotion();
  const disableMotion = Boolean(reduce || motionPaused);
  const heroRef = useRef<HTMLElement | null>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [userPaused, setUserPaused] = useState(false);

  // Scroll-linked vertical depth + gentle scale compression on compositor
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);

  // Subtle pointer-reactive parallax on desktop fine pointer
  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mx = useSpring(rawMx, { stiffness: 120, damping: 24 });
  const my = useSpring(rawMy, { stiffness: 120, damping: 24 });

  const scenes = useMemo<
    {
      id: SceneId;
      label: string;
      caption: string;
      src: string;
      alt: string;
      page: PageId;
    }[]
  >(
    () => [
      {
        id: 'bowling',
        label: lang === 'en' ? 'Bowling' : 'באולינג',
        caption:
          lang === 'en'
            ? '10 warm timber lanes · shoes included'
            : '10 מסלולי עץ חמים · כולל נעליים',
        src: venuePhotos.bowlingLodge,
        alt: galleryPhotos[0].alt[lang],
        page: 'bowling',
      },
      {
        id: 'laser-tag',
        label: lang === 'en' ? 'Laser Tag' : 'לייזר טאג',
        caption:
          lang === 'en'
            ? 'Two-level Old West arena · 17+ modes'
            : 'זירת מערב פרוע דו-קומתית · מעל 17 מצבים',
        src: venuePhotos.laserTagSaloon,
        alt: galleryPhotos[1].alt[lang],
        page: 'laser-tag',
      },
      {
        id: 'vr',
        label: lang === 'en' ? 'VR Arena' : 'זירת VR',
        caption:
          lang === 'en'
            ? 'Shared virtual missions · up to 6 players'
            : 'משימות וירטואליות משותפות · עד 6 שחקנים',
        src: venuePhotos.vrArena,
        alt: galleryPhotos[3].alt[lang],
        page: 'vr-arena',
      },
      {
        id: 'parties',
        label: lang === 'en' ? 'Parties' : 'מסיבות',
        caption:
          lang === 'en'
            ? 'Reserved mezzanine overlooking the lanes'
            : 'מרפסת שמורה המשקיפה על המסלולים',
        src: venuePhotos.birthdayMezzanine,
        alt: galleryPhotos[2].alt[lang],
        page: 'parties',
      },
    ],
    [lang]
  );

  useEffect(() => {
    if (disableMotion || userPaused) return;
    const id = window.setInterval(() => {
      setSceneIdx((idx) => (idx + 1) % scenes.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [disableMotion, userPaused, scenes.length, sceneIdx]);

  const active = scenes[sceneIdx];

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disableMotion || e.pointerType !== 'mouse' || !heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    rawMx.set(nx * -18);
    rawMy.set(ny * -10);
  };

  const onPointerLeave = () => {
    rawMx.set(0);
    rawMy.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="surface-dark relative -mt-20 pt-20 overflow-hidden min-h-[88svh] flex flex-col justify-end"
    >
      {/* Multi-layer parallax photo stage with directional clip-path iris crossfade */}
      <motion.div
        style={disableMotion ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          style={disableMotion ? undefined : { x: mx, y: my }}
          className="absolute -inset-6 will-change-transform"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.img
              key={active.id}
              src={active.src}
              alt=""
              width={2000}
              height={1116}
              loading="eager"
              fetchPriority={sceneIdx === 0 ? 'high' : 'auto'}
              decoding="async"
              initial={
                disableMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      clipPath: 'circle(18% at 50% 60%)',
                      scale: 1.07,
                    }
              }
              animate={
                disableMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      clipPath: 'circle(130% at 50% 60%)',
                      scale: 1,
                    }
              }
              exit={disableMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.72, ease: EASE_OUT }}
              className={`absolute inset-0 h-full w-full object-cover object-center ${
                disableMotion ? '' : 'hero-ambient'
              }`}
            />
          </AnimatePresence>
        </motion.div>

        {/* Warm basalt scrims ensuring AAA contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-inverse via-inverse/78 sm:via-inverse/62 to-inverse/35" />
        <div className="pointer-events-none absolute inset-0 bg-radial-[at_85%_68%] from-inverse/65 via-transparent to-transparent ltr:bg-radial-[at_15%_68%]" />
      </motion.div>

      {/* Subtle warm lantern motes */}
      <GoldenMotes paused={motionPaused} />

      {/* Main Hero Copy & Controls — immediately visible on frame 1 (zero opacity-0 flash) */}
      <motion.div
        style={disableMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pt-28 pb-10 sm:pb-14 space-y-8 will-change-transform"
      >
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-inverse/75 border border-hairline-inverse px-4 py-1.5 backdrop-blur-sm">
            <span className="relative inline-flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="gl-beacon-ring absolute inset-0 rounded-full bg-gold" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
            </span>
            <span className="text-xs font-bold text-ink-inverse">
              {lang === 'en'
                ? 'Opening Summer 2028 · Delek Mall, Katzrin'
                : 'פותחים בקיץ 2028 · קניון דלק, קצרין'}
            </span>
          </div>

          <h1
            id="page-heading"
            tabIndex={-1}
            className="font-display font-extrabold text-ink-inverse leading-[1.04] tracking-tight focus-visible:outline-gold"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            <motion.span
              initial={disableMotion ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="block"
            >
              <BrandOnDark />
            </motion.span>
            <KineticHeadline
              text={siteConfig.tagline[lang]}
              paused={motionPaused}
              delay={0.05}
              className="block mt-2 accent-script text-gold font-bold"
              as="span"
            />
          </h1>

          <motion.p
            initial={disableMotion ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.44, delay: 0.08, ease: EASE_OUT }}
            className="max-w-[58ch] text-lg sm:text-xl text-ink-inverse font-medium leading-relaxed"
          >
            {lang === 'en'
              ? 'Ten bowling lanes, a 6-player multiplayer VR arena, two-level laser tag, and a Glatt kosher meat kitchen and bar — at Delek Mall, Katzrin.'
              : 'עשרה מסלולי באולינג, זירת VR ל-6 שחקנים, לייזר טאג דו-קומתי, ומטבח בשרי גלאט כשר ובר — בקניון דלק, קצרין.'}
          </motion.p>
        </div>

        <motion.div
          initial={disableMotion ? false : { y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.44, delay: 0.12, ease: EASE_OUT }}
          className="flex flex-wrap items-center gap-3"
        >
          <MagneticWrap paused={motionPaused}>
            <SplitButton
              primaryLabel={lang === 'en' ? 'Plan a Party' : 'תכנון מסיבה או אירוע'}
              onPrimary={() => onNavigate('parties')}
              menuAriaLabel={lang === 'en' ? 'More booking options' : 'אפשרויות הזמנה נוספות'}
              actions={[
                { label: lang === 'en' ? 'Birthday Party' : 'יום הולדת', onClick: () => onNavigate('parties') },
                { label: lang === 'en' ? 'Bar / Bat Mitzvah' : 'בר / בת מצווה', onClick: () => onNavigate('parties') },
                { label: lang === 'en' ? 'Groups & Corporate' : 'קבוצות ואירועי חברה', onClick: () => onNavigate('groups-events') },
                { label: lang === 'en' ? 'Soldiers & IDF' : 'חיילים וצה״ל', onClick: () => onNavigate('soldiers') },
              ]}
            />
          </MagneticWrap>
          <MagneticWrap paused={motionPaused}>
            <LinkButton
              variant="outlineInverse"
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{lang === 'en' ? 'WhatsApp us' : 'דברו איתנו ב-WhatsApp'}</span>
            </LinkButton>
          </MagneticWrap>
        </motion.div>

        {/* Interactive Hero Scene Switcher Rail */}
        <div
          onMouseEnter={() => setUserPaused(true)}
          onMouseLeave={() => setUserPaused(false)}
          onFocus={() => setUserPaused(true)}
          onBlur={() => setUserPaused(false)}
          className="scene-switcher pt-4 border-t border-hairline-inverse flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div
            role="tablist"
            aria-label={lang === 'en' ? 'Preview venue spaces' : 'תצוגת מתחמי הבילוי'}
            className="flex flex-wrap items-center gap-2"
          >
            {scenes.map((scene, idx) => {
              const selected = idx === sceneIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSceneIdx(idx)}
                  className={`relative overflow-hidden min-h-11 rounded-full px-4 text-sm font-bold transition-colors ${
                    selected
                      ? 'text-inverse'
                      : 'bg-inverse-elev/80 text-ink-inverse border border-hairline-inverse hover:bg-inverse-elev'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="heroScenePill"
                      transition={SPRING_UI}
                      className="absolute inset-0 bg-elevated rounded-full"
                    />
                  )}
                  <span className="relative z-10">{scene.label}</span>
                  {selected && !disableMotion && (
                    <span
                      key={`bar-${scene.id}-${sceneIdx}`}
                      aria-hidden="true"
                      className="scene-progress-bar scene-progress-active absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-ember z-10"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.button
              key={active.id}
              type="button"
              onClick={() => onNavigate(active.page)}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="pressable inline-flex items-center gap-2 text-start text-sm font-semibold text-ink-inverse hover:text-gold min-h-11 self-start lg:self-auto"
            >
              <span>{active.caption}</span>
              <ArrowRight className="h-4 w-4 text-gold shrink-0 rtl:-scale-x-100" aria-hidden="true" />
            </motion.button>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
