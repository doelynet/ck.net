"use client"

import * as React from "react"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react"

export interface NavItem { label: string; href: string; active?: boolean }
export interface ChrisFilm {
  title: string
  category: "commercial" | "feature" | "series"
  client?: string
  description?: string
  year?: number
  role?: string
  region?: string
  thumbnail: string
  featured?: boolean
  order: number
  links: { platform: "youtube" | "instagram" | "vimeo" | "facebook" | "imdb" | "other"; url: string }[]
}
export interface ChrisMotion {
  delays: { nav: number; intro: number; name: number; portrait: number; card: number }
  letterStagger: number
  depth: number
  cardTilt: number
  cardCycle: number
  spotlight: number
  cursor: { enabled: boolean; readLabel: string }
}
export interface ChrisSplash { enabled: boolean; duration: number; color: string }
export interface ChrisHeroProps {
  brand?: { name: string; href: string }
  navLinks?: { left: NavItem[]; right: NavItem[] }
  navCta?: { label: string; href: string }
  navStatus?: { label: string; detail: string }
  name?: { first: string; last: string }
  intro?: { roles: string[]; headline: string[]; description: string }
  portrait?: { src: string; alt: string; width: number; height: number }
  films?: ChrisFilm[]
  filmCard?: { href: string; label: string; open: string; close: string; soon: string; watch: string }
  socialLinks?: { label: string; href: string }[]
  motion?: Partial<ChrisMotion>
  splash?: Partial<ChrisSplash>
  reducedMotion?: boolean
  className?: string
}

const HERO_REVEAL_DURATION = 0.72
const FILM_TRANSITION_DURATION = 0.72
const FILM_EXIT_ADVANCE_DELAY = 720
const STATUS_ROTATION_INTERVAL = 10_000
const BOOKING_STATUS = { label: "Now Booking", detail: "for 2027" }

const DEFAULT_MOTION: ChrisMotion = {
  delays: { nav: 0.35, intro: 0.55, name: 0.7, portrait: 0.9, card: 1.05 },
  letterStagger: 0.045, depth: 12, cardTilt: 9, cardCycle: 6000, spotlight: 0.28,
  cursor: { enabled: true, readLabel: "Open" },
}
const DEFAULT_FILM_CARD = { href: "#work", label: "Selected work", open: "Open", close: "Close and show the next film", soon: "Link coming soon", watch: "Watch" }
const TINTS = ["#efe9df"]
const CATEGORY_LABEL: Record<ChrisFilm["category"], string> = { commercial: "TVC", series: "Series", feature: "Film" }
const cx = (...values: Array<string | undefined | false>) => values.filter(Boolean).join(" ")

const BLOCK_CSS = `
.ck-root{--ck-page:#f6f4f0;--ck-accent:#ff4829;--ck-ink:#171412;--ck-muted:#77716e;--ck-paper:#efe9df;--ck-line:rgba(23,20,18,.17);position:relative;isolation:isolate;overflow:hidden;min-height:100svh;background:var(--ck-page);color:var(--ck-ink);font-family:var(--font-figtree),var(--font-inter),ui-sans-serif,system-ui,sans-serif;font-weight:400;container-type:inline-size}
.ck-root *{box-sizing:border-box}.ck-root a,.ck-root button{color:inherit}.ck-root a:focus-visible,.ck-root button:focus-visible,.ck-slate-content:focus-visible{outline:2px solid var(--ck-accent);outline-offset:5px}.ck-shell{width:min(100% - 9.2vw,1440px);margin-inline:auto;position:relative;min-height:100svh;display:flex;flex-direction:column}.ck-nav{height:92px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--ck-line);position:relative;z-index:12}.ck-brand{display:flex;align-items:center;text-decoration:none}.ck-brand img{display:block;width:68px;height:auto}.ck-nav-groups{display:flex;align-items:center;gap:clamp(24px,5vw,78px)}.ck-nav-group{display:flex;align-items:center;gap:clamp(16px,2.3vw,34px)}.ck-nav-link{position:relative;display:inline-flex;overflow:hidden;height:22px;text-decoration:none;font-size:12px;letter-spacing:.035em;color:var(--ck-muted)!important}.ck-nav-link span{transition:transform .35s cubic-bezier(.2,.7,.2,1)}.ck-nav-link:hover span{transform:translateY(-100%)}.ck-nav-link span:last-child{position:absolute;transform:translateY(100%);color:var(--ck-ink)}.ck-nav-link:hover span:last-child{transform:translateY(0)}.ck-nav-link[data-active=true]{color:var(--ck-ink)!important}.ck-nav-cta{background:var(--ck-ink);color:var(--ck-page)!important;border-radius:99px;padding:12px 18px;text-decoration:none;font-size:12px;transition:background .2s,transform .2s}.ck-nav-cta:hover{background:var(--ck-accent);transform:translateY(-2px)}.ck-status{display:flex;align-items:center;gap:9px;font-size:11px;color:var(--ck-muted);white-space:nowrap}.ck-status-dot{height:7px;width:7px;border-radius:50%;background:var(--ck-accent);box-shadow:0 0 0 3px rgba(255,72,41,.13)}.ck-status strong{color:var(--ck-ink);font-weight:600}.ck-mobile-menu{display:none;background:none;border:0;padding:8px}.ck-main{flex:1;position:relative;display:grid;grid-template-columns:minmax(0,1fr);align-items:center;padding:clamp(58px,8.5cqw,128px) 0 clamp(70px,9cqw,130px)}.ck-composition{position:relative;width:100%;min-height:clamp(610px,57cqw,820px);display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:1fr auto;align-items:start}.ck-name{position:relative;z-index:4;grid-column:1/12;grid-row:1;margin:0;pointer-events:none;font-family:var(--font-inter),ui-sans-serif,sans-serif;font-weight:900;line-height:.76;letter-spacing:-.095em;text-transform:uppercase}.ck-name-line{display:block;white-space:nowrap;overflow:visible}.ck-name-first{font-size:clamp(112px,18.2cqw,246px);color:var(--ck-accent);width:max-content;max-width:100%;letter-spacing:-.09em}.ck-name-last{font-size:clamp(96px,14.8cqw,202px);color:var(--ck-ink);text-align:right;letter-spacing:-.105em;padding-right:1.5%}.ck-mask{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .04em .09em 0;margin-bottom:-.09em}.ck-mask-inner{display:inline-block;transform:translateY(110%)}.ck-intro{position:relative;z-index:6;grid-column:1/5;grid-row:2;align-self:end;margin-top:34px;max-width:390px}.ck-role-list{display:flex;align-items:center;flex-wrap:wrap;gap:7px;margin-bottom:19px;color:var(--ck-muted);font-size:11px;letter-spacing:.09em;text-transform:uppercase}.ck-role-sep{color:var(--ck-accent);font-weight:600}.ck-rule{width:30px;height:2px;background:var(--ck-accent);margin-bottom:18px}.ck-headline{font-family:var(--font-inter),ui-sans-serif,sans-serif;font-size:clamp(21px,2.4cqw,31px);line-height:1.16;letter-spacing:-.055em;font-weight:800;margin:0 0 14px;text-wrap:balance}.ck-description{font-size:13px;line-height:1.55;color:var(--ck-muted);max-width:350px;margin:0}.ck-social{display:flex;gap:19px;margin-top:28px}.ck-social a{font-size:11px;text-decoration:none;color:var(--ck-muted);transition:color .2s}.ck-social a:hover{color:var(--ck-accent)}.ck-portrait-wrap{position:absolute;z-index:3;left:41%;bottom:0;width:min(39%,470px);height:70%;display:flex;align-items:flex-end;justify-content:center;pointer-events:none}.ck-portrait{display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom}.ck-silhouette{height:87%;width:72%;position:relative;overflow:hidden;background:linear-gradient(145deg,#d8d3cd,#c4beb8);border-radius:47% 47% 7% 7% / 24% 24% 4% 4%;filter:drop-shadow(0 22px 26px rgba(23,20,18,.12))}.ck-silhouette:before{content:"";position:absolute;width:35%;height:35%;border-radius:50%;background:#cfcac4;left:32.5%;top:4%;box-shadow:inset -7px -4px 10px rgba(23,20,18,.055)}.ck-silhouette:after{content:"";position:absolute;width:74%;height:53%;left:13%;top:39%;border-radius:48% 48% 0 0;background:linear-gradient(110deg,#d2cdc7,#c2bcb6)}.ck-spotlight{position:absolute;inset:0;pointer-events:none;z-index:4;background:radial-gradient(ellipse at var(--ck-px,55%) var(--ck-py,45%),rgba(255,72,41,.13),transparent 38%);mix-blend-mode:multiply}.ck-film-area{position:absolute;z-index:7;right:1.5%;top:0;width:clamp(220px,22cqw,312px);perspective:1100px}.ck-film-button{display:block;position:relative;width:100%;padding:0;border:0;background:none;text-align:left;cursor:pointer;touch-action:pan-y}.ck-film-stage{position:relative;width:100%;aspect-ratio:2/3;transform-style:preserve-3d;box-shadow:0 21px 38px rgba(36,28,23,.2),0 4px 8px rgba(36,28,23,.11);border-radius:5px;transition:box-shadow .35s}.ck-film-button:hover .ck-film-stage{box-shadow:0 30px 46px rgba(36,28,23,.23),0 6px 12px rgba(36,28,23,.12)}.ck-film-inner{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .72s cubic-bezier(.2,.72,.16,1);border-radius:5px}.ck-film-inner[data-open=true]{transform:rotateY(180deg)}.ck-poster-face,.ck-slate-face{position:absolute;inset:0;overflow:hidden;border-radius:5px;backface-visibility:hidden}.ck-poster-face{background:var(--ck-poster-tint,#f8dccb);transform:rotateY(0);display:flex;align-items:center;justify-content:center}.ck-poster-image{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:10%;background:#fff}.ck-poster-type{position:absolute;inset:0;padding:23px 19px 19px 31px;display:flex;flex-direction:column;justify-content:space-between;color:var(--ck-ink);text-transform:uppercase}.ck-poster-category{font-size:9px;letter-spacing:.13em;font-weight:600}.ck-poster-client{font-family:var(--font-inter),ui-sans-serif,sans-serif;font-weight:900;letter-spacing:-.09em;line-height:.82;font-size:clamp(34px,4.5cqw,63px);overflow-wrap:anywhere}.ck-poster-year{font-size:10px;letter-spacing:.12em;align-self:flex-end}.ck-perforation{position:absolute;left:9px;top:0;bottom:0;width:8px;display:flex;flex-direction:column;justify-content:space-around}.ck-perforation i{width:6px;height:9px;border:1px solid rgba(23,20,18,.38);border-radius:2px}.ck-slate-face{transform:rotateY(180deg);background:var(--ck-paper);padding:25px 21px;display:flex;flex-direction:column;justify-content:space-between}.ck-slate-content{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.ck-clapper{position:absolute;left:0;right:0;top:0;height:32px;background:repeating-linear-gradient(135deg,var(--ck-ink) 0 14px,var(--ck-page) 14px 28px);transform-origin:8% 100%;transform:rotate(-9deg);transition:transform .22s cubic-bezier(.2,.85,.25,1);border-bottom:2px solid var(--ck-ink)}.ck-film-inner[data-open=true] .ck-clapper{transform:rotate(0)}.ck-slate-title{font-family:var(--font-inter),ui-sans-serif,sans-serif;font-size:clamp(19px,2.4cqw,30px);line-height:1;letter-spacing:-.055em;font-weight:900;text-transform:uppercase;margin-top:30px;overflow-wrap:anywhere}.ck-slate-meta{display:grid;gap:9px;margin-top:20px}.ck-slate-description{margin:14px 0 0;color:var(--ck-ink);font-size:14px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}.ck-slate-row{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid rgba(23,20,18,.16);padding-bottom:6px;font-size:10px}.ck-slate-row dt{color:var(--ck-muted);font-size:8px;letter-spacing:.13em;text-transform:uppercase}.ck-slate-row dd{margin:0;text-align:right;font-weight:600}.ck-watch{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:max-content;min-height:38px;border-radius:999px;background:var(--ck-accent);color:white!important;padding:0 15px;font-size:11px;font-weight:600;text-decoration:none;transition:transform .2s,background .2s}.ck-watch:hover{transform:translateY(-2px);background:#e83c20}.ck-watch[aria-disabled=true]{background:var(--ck-muted);cursor:not-allowed}.ck-caption{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:13px}.ck-caption-label{font-size:10px;color:var(--ck-muted);white-space:nowrap}.ck-caption-cats{display:flex;align-items:center;gap:6px;font-size:9px;color:var(--ck-muted);white-space:nowrap}.ck-caption-cats b{color:var(--ck-accent);font-weight:600}.ck-arrow-disc{width:28px;height:28px;flex:none;display:grid;place-items:center;background:var(--ck-accent);color:white!important;border-radius:50%;transition:transform .25s}.ck-film-area:hover .ck-arrow-disc{transform:rotate(45deg)}.ck-film-swap{position:absolute;inset:0;pointer-events:none;transform-style:preserve-3d}.ck-film-swap[data-direction=next]{animation:ck-swap-in .9s cubic-bezier(.65,0,.35,1) both}.ck-film-swap[data-direction=leave]{animation:ck-swap-out .9s cubic-bezier(.65,0,.35,1) both}@keyframes ck-swap-in{from{opacity:0;transform:translateX(24%) rotateY(-12deg)}to{opacity:1;transform:translateX(0) rotateY(0)}}@keyframes ck-swap-out{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(-25%) rotateY(12deg)}}.ck-cursor{position:fixed;z-index:50;left:0;top:0;pointer-events:none;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;background:var(--ck-accent);color:white;font-size:10px;font-weight:600;transform:translate(-50%,-50%);mix-blend-mode:normal}.ck-splash{position:absolute;z-index:30;inset:0;pointer-events:none;overflow:hidden;background:transparent}.ck-splash:before{content:"";position:absolute;inset:0;background:var(--ck-accent);clip-path:circle(0 at 50% 50%);animation:ck-splash-open 1.15s cubic-bezier(.76,0,.24,1) forwards}.ck-splash:after{content:"";position:absolute;inset:0;border:1px solid var(--ck-accent);border-radius:50%;transform:scale(.01);animation:ck-outline-open 1.1s cubic-bezier(.76,0,.24,1) forwards}@keyframes ck-splash-open{0%{clip-path:circle(150% at 50% 50%)}45%{clip-path:circle(150% at 50% 50%)}100%{clip-path:circle(0 at 50% 50%)}}@keyframes ck-outline-open{0%{transform:scale(.01);opacity:1}100%{transform:scale(2.8);opacity:0}}.ck-menu-overlay{display:none}.ck-visually-hidden{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
.ck-status-copy{display:flex;align-items:center;gap:8px;white-space:nowrap}@container (min-width:1024px){.ck-main{padding-top:4cqw;padding-bottom:4cqw}.ck-composition{min-height:44cqw;grid-template-rows:minmax(0,1fr) 212px}.ck-name{grid-column:1/9;grid-row:1;align-self:start}.ck-name-first{font-size:18.8cqw;line-height:.7}.ck-name-last{font-size:13.7cqw;line-height:.75}.ck-intro{grid-column:1/5;grid-row:2;margin-top:0;align-self:start;padding-top:10px}.ck-portrait-wrap{left:31%;width:40%;height:79%;bottom:0}.ck-film-area{right:1%;top:0;width:22cqw;max-width:312px}.ck-name-first .ck-mask-inner,.ck-name-last .ck-mask-inner{transform:translateY(0)}}
@container (max-width:1023px){.ck-shell{width:min(100% - 48px,800px)}.ck-nav{height:76px}.ck-nav-groups{gap:24px}.ck-nav-group{gap:18px}.ck-status{display:none}.ck-main{padding:72px 0 58px}.ck-composition{min-height:780px;display:flex;flex-direction:column;align-items:stretch}.ck-name{order:0;z-index:4}.ck-name-first{font-size:clamp(110px,20vw,180px);line-height:.74}.ck-name-last{font-size:clamp(85px,15.3vw,136px);line-height:.78}.ck-film-area{position:absolute;right:0;top:14px;width:clamp(190px,27vw,250px)}.ck-portrait-wrap{left:28%;width:47%;height:62%;bottom:10%;}.ck-intro{order:2;margin-top:auto;padding-top:0;max-width:380px}.ck-headline{font-size:27px}}
@container (max-width:620px){.ck-shell{width:calc(100% - 38px)}.ck-nav{height:67px}.ck-nav-groups{display:none}.ck-mobile-menu{display:block}.ck-main{padding:53px 0 42px}.ck-composition{min-height:835px}.ck-name-first{font-size:clamp(100px,25.7vw,139px);letter-spacing:-.105em}.ck-name-last{font-size:clamp(76px,18.5vw,102px);letter-spacing:-.105em;padding-right:0}.ck-film-area{right:1%;top:0;width:clamp(155px,43vw,202px)}.ck-film-stage{box-shadow:0 13px 26px rgba(36,28,23,.17)}.ck-caption{margin-top:9px}.ck-caption-label{font-size:9px}.ck-caption-cats{font-size:8px;gap:4px}.ck-arrow-disc{width:25px;height:25px}.ck-portrait-wrap{width:58%;left:21%;height:50%;bottom:19%}.ck-intro{margin-top:auto;max-width:100%}.ck-role-list{font-size:9px;gap:6px;margin-bottom:13px}.ck-rule{margin-bottom:14px}.ck-headline{font-size:24px;margin-bottom:11px}.ck-description{font-size:13px;max-width:330px}.ck-social{margin-top:19px}.ck-menu-overlay{display:flex;position:fixed;inset:0;z-index:20;background:var(--ck-page);padding:26px 22px;flex-direction:column}.ck-menu-top{display:flex;align-items:center;justify-content:space-between}.ck-menu-close{background:none;border:0;padding:8px}.ck-menu-links{display:flex;flex-direction:column;gap:20px;margin-top:75px}.ck-menu-links a{font-family:var(--font-inter),ui-sans-serif,sans-serif;font-size:40px;letter-spacing:-.06em;text-decoration:none;font-weight:800}.ck-menu-links .ck-nav-cta{font-family:var(--font-figtree),ui-sans-serif,sans-serif;font-size:14px;letter-spacing:0;align-self:flex-start;margin-top:10px}}
@media(prefers-reduced-motion:reduce){.ck-root *, .ck-root *:before,.ck-root *:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`

function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(false)
  React.useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update(); media.addEventListener?.("change", update)
    return () => media.removeEventListener?.("change", update)
  }, [query])
  return matches
}

function InkButton({ children, href, disabled, onClick }: { children: React.ReactNode; href?: string; disabled?: boolean; onClick?: (event: React.MouseEvent) => void }) {
  if (href && !disabled) return <a className="ck-watch" href={href} target="_blank" rel="noreferrer" onClick={onClick}>{children}<ArrowUpRight size={14} aria-hidden="true" /></a>
  return <button type="button" className="ck-watch" aria-disabled={disabled || undefined} disabled={disabled} onClick={onClick}>{children}<ArrowUpRight size={14} aria-hidden="true" /></button>
}

function MaskedWord({ word, delay, stagger, reduced, variant }: { word: string; delay: number; stagger: number; reduced: boolean; variant: "first" | "last" }) {
  return <span className={`ck-name-line ck-name-${variant}`} aria-label={word}>{Array.from(word).map((letter, index) => (
    <span className="ck-mask" key={`${word}-${index}`} aria-hidden="true"><motion.span className="ck-mask-inner" initial={false} animate={{ y: "0%" }} transition={{ duration: reduced ? 0 : HERO_REVEAL_DURATION, ease: [.76, 0, .24, 1], delay: reduced ? 0 : delay + index * stagger }}>{letter}</motion.span></span>
  ))}</span>
}

function FilmCard({ films, filmCard, motionSettings, reduced }: { films: ChrisFilm[]; filmCard: typeof DEFAULT_FILM_CARD; motionSettings: ChrisMotion; reduced: boolean }) {
  const ordered = React.useMemo(() => [...films].sort((a, b) => a.order - b.order), [films])
  const [index, setIndex] = React.useState(0)
  const [open, setOpen] = React.useState(false)
  const [visible, setVisible] = React.useState(true)
  const [tabVisible, setTabVisible] = React.useState(true)
  const [pointerFine, setPointerFine] = React.useState(false)
  const [cursorOn, setCursorOn] = React.useState(false)
  const [cursorPoint, setCursorPoint] = React.useState({ x: -100, y: -100 })
  const cardRef = React.useRef<HTMLDivElement>(null)
  const stageX = useMotionValue(0)
  const stageY = useMotionValue(0)
  const springX = useSpring(stageX, { stiffness: 140, damping: 18, mass: .7 })
  const springY = useSpring(stageY, { stiffness: 140, damping: 18, mass: .7 })
  const rotateY = useTransform(springX, [-1, 1], [-motionSettings.cardTilt, motionSettings.cardTilt - 28])
  const rotateX = useTransform(springY, [-1, 1], [4 + motionSettings.cardTilt / 2, 4 - motionSettings.cardTilt / 2])
  const current = ordered[index]
  const categories = React.useMemo(() => Array.from(new Set(ordered.map((film) => CATEGORY_LABEL[film.category]))), [ordered])
  const isPlaceholder = !current?.thumbnail || current.thumbnail === "/images/placeholder.svg"

  React.useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onVisibility)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 })
    const node = cardRef.current
    if (node) observer.observe(node)
    const fine = window.matchMedia("(pointer:fine)")
    const onFine = () => setPointerFine(fine.matches)
    onFine(); fine.addEventListener?.("change", onFine)
    return () => { document.removeEventListener("visibilitychange", onVisibility); observer.disconnect(); fine.removeEventListener?.("change", onFine) }
  }, [])

  const advance = React.useCallback(() => setIndex((value) => (value + 1) % ordered.length), [ordered.length])
  React.useEffect(() => {
    if (ordered.length < 2 || reduced || open || cursorOn || !visible || !tabVisible || !pointerFine) return
    const timer = window.setInterval(advance, motionSettings.cardCycle)
    return () => window.clearInterval(timer)
  }, [advance, cursorOn, motionSettings.cardCycle, ordered.length, open, pointerFine, reduced, tabVisible, visible])

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  React.useEffect(() => {
    if (open || reduced || !pointerFine) { stageX.set(0); stageY.set(0); return }
    const node = cardRef.current
    if (!node) return
    const move = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect()
      stageX.set(Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - .5) * 2)))
      stageY.set(Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - .5) * 2)))
      setCursorPoint({ x: event.clientX, y: event.clientY })
    }
    node.addEventListener("pointermove", move)
    return () => node.removeEventListener("pointermove", move)
  }, [open, pointerFine, reduced, stageX, stageY])


  const toggle = () => {
    if (open) { setOpen(false); window.setTimeout(advance, reduced ? 0 : FILM_EXIT_ADVANCE_DELAY) }
    else setOpen(true)
  }
  const onPointerLeave = () => { setCursorOn(false); stageX.set(0); stageY.set(0) }
  if (!current) return null
  const fields = [
    ["Title", current.title], ["Client", current.client], ["Role", current.role], ["Year", current.year], ["Region", current.region],
  ].filter((item): item is [string, string | number] => item[1] !== undefined && item[1] !== "")
  const liveText = [...fields.map(([label, value]) => `${label}: ${value}`), ...(current.description ? [`Description: ${current.description}`] : [])].join(". ")
  return <div className="ck-film-area" ref={cardRef} onPointerEnter={() => setCursorOn(pointerFine && !reduced)} onPointerLeave={onPointerLeave}>
    <div className="ck-film-button" role="button" tabIndex={0} aria-expanded={open} aria-label={open ? filmCard.close : `Open ${current.title}`} onClick={toggle} onKeyDown={(event) => { if (event.target !== event.currentTarget) return; if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle() } }}>
      <AnimatePresence mode="sync">
      <motion.div key={index} className="ck-film-stage" initial={false} animate={{ x: 0, opacity: 1 }} exit={reduced ? undefined : { x: -70, opacity: 0 }} style={{ rotateX: reduced ? 4 : pointerFine ? rotateX : 4, rotateY: reduced ? -14 : pointerFine ? rotateY : -14 }} transition={{ duration: reduced ? 0 : FILM_TRANSITION_DURATION, ease: [.65, 0, .35, 1] }}>
        <div className="ck-film-inner" data-open={open} style={{ "--ck-poster-tint": TINTS[index % TINTS.length] } as React.CSSProperties}>
          <div className="ck-poster-face">
            {isPlaceholder ? <><div className="ck-perforation" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} />)}</div><div className="ck-poster-type"><span className="ck-poster-category">{CATEGORY_LABEL[current.category]}</span><strong className="ck-poster-client">{current.client || current.title}</strong>{current.year && <span className="ck-poster-year">{current.year}</span>}</div></> : <img className="ck-poster-image" src={current.thumbnail} alt={`${current.title} film poster`} />}
          </div>
          <div className="ck-slate-face"><div className="ck-clapper" /><div className="ck-slate-content" tabIndex={open ? 0 : -1} aria-label={`${current.title} project details`}><div className="ck-slate-title">{current.title}</div><dl className="ck-slate-meta">{fields.map(([label, value]) => <div className="ck-slate-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>{current.description && <p className="ck-slate-description">{current.description}</p>}</div><InkButton href={current.links[0]?.url} disabled={!current.links[0]} onClick={(event) => event.stopPropagation()}>{current.links[0] ? filmCard.watch : filmCard.soon}</InkButton></div>
        </div>
      </motion.div>
      </AnimatePresence>
    </div>
    <div className="ck-caption"><span className="ck-caption-label">{filmCard.label}</span><span className="ck-caption-cats">{categories.map((category, i) => <React.Fragment key={category}>{i > 0 && <b>/</b>}{category}</React.Fragment>)}</span><a className="ck-arrow-disc" href={filmCard.href} aria-label={filmCard.label}><ArrowDownRight size={17} aria-hidden="true" /></a></div>
    <span className="ck-visually-hidden" aria-live="polite">{open ? liveText : ""}</span>
    {cursorOn && <motion.div className="ck-cursor" animate={{ x: cursorPoint.x, y: cursorPoint.y }} transition={{ type: "spring", stiffness: 320, damping: 28 }}>{motionSettings.cursor.readLabel}</motion.div>}
  </div>
}

export default function ChrisHero({
  brand = { name: "CK", href: "/" }, navLinks = { left: [{ label: "Home", href: "/", active: true }, { label: "About", href: "#about" }], right: [{ label: "Work", href: "#work" }, { label: "Resume", href: "/res/resume.pdf" }] },
  navCta = { label: "Contact", href: "/contact" }, navStatus = { label: "Now booking", detail: "2027" },
  name = { first: "Chris", last: "Kimunya" }, intro = { roles: ["Film Maker", "1st Assistant Director", "Director"], headline: ["From first call sheet", "to final wrap, I keep", "the story on schedule."], description: "I work across TV commercials, television series and international features, keeping sets calm and stories on track. Access the Contact page to book a date." },
  portrait, films = [], filmCard = DEFAULT_FILM_CARD, socialLinks = [], motion: motionOverrides, splash, reducedMotion: reducedMotionProp, className,
}: ChrisHeroProps) {
  const [mounted, setMounted] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const systemReduced = useReducedMotion()
  const mediaReduced = useMediaQuery("(prefers-reduced-motion: reduce)")
  const reduced = reducedMotionProp ?? Boolean(systemReduced || mediaReduced)
  const [bookingVisible, setBookingVisible] = React.useState(false)
  const settings: ChrisMotion = { ...DEFAULT_MOTION, ...motionOverrides, delays: { ...DEFAULT_MOTION.delays, ...motionOverrides?.delays }, cursor: { ...DEFAULT_MOTION.cursor, ...motionOverrides?.cursor } }
  React.useEffect(() => { setMounted(true) }, [])
  React.useEffect(() => {
    const timer = window.setInterval(() => setBookingVisible((visible) => !visible), STATUS_ROTATION_INTERVAL)
    return () => window.clearInterval(timer)
  }, [])
  const nav = [...navLinks.left, ...navLinks.right]
  const allNav = [...nav, navCta]
  return <section id="about" className={cx("ck-root", className)}>
    <style>{BLOCK_CSS}</style>
    <div className="ck-shell">
      <header className="ck-nav">
        <a className="ck-brand" href={brand.href} aria-label={`${brand.name} home`}><img src="/ck-logo-cropped.png" alt="" /></a>
        <nav className="ck-nav-groups" aria-label="Main navigation"><div className="ck-nav-group">{navLinks.left.map((item) => <NavLink key={item.label} item={item} />)}</div><div className="ck-nav-group">{navLinks.right.map((item) => <NavLink key={item.label} item={item} />)}</div></nav>
        <div className="ck-status" role="status" aria-live="polite" aria-atomic="true"><i className="ck-status-dot" aria-hidden="true" /><AnimatePresence mode="wait" initial={false}><motion.span key={bookingVisible ? "booking" : "availability"} className="ck-status-copy" initial={reduced ? false : { opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -3 }} transition={{ duration: reduced ? 0 : 0.24, ease: "easeOut" }}><span>{bookingVisible ? BOOKING_STATUS.label : navStatus.label}</span><strong>{bookingVisible ? BOOKING_STATUS.detail : navStatus.detail}</strong></motion.span></AnimatePresence></div>
        <a className="ck-nav-cta" href={navCta.href}>{navCta.label}</a>
        <button type="button" className="ck-mobile-menu" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={19} /></button>
      </header>
      <main className="ck-main"><div className="ck-composition">
        <h1 className="ck-name"><MaskedWord word={name.first} delay={settings.delays.name} stagger={settings.letterStagger} reduced={reduced} variant="first" /><MaskedWord word={name.last} delay={settings.delays.name + .22} stagger={settings.letterStagger} reduced={reduced} variant="last" /></h1>
        <div className="ck-portrait-wrap" aria-hidden="true">{portrait ? <img className="ck-portrait" src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} /> : <div className="ck-silhouette" />}</div>
        {!reduced && <div className="ck-spotlight" />}
        <div className="ck-intro"><div className="ck-role-list">{intro.roles.map((role, i) => <React.Fragment key={role}>{i > 0 && <span className="ck-role-sep">/</span>}{role}</React.Fragment>)}</div><div className="ck-rule" /><h2 className="ck-headline">{intro.headline.map((line, i) => <React.Fragment key={line}>{line}{i < intro.headline.length - 1 && <br />}</React.Fragment>)}</h2><p className="ck-description">{intro.description}</p><div className="ck-social">{socialLinks.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}</div></div>
        {films.length > 0 && <FilmCard films={films} filmCard={filmCard} motionSettings={settings} reduced={reduced} />}
      </div></main>
      {mounted && !reduced && splash?.enabled !== false && <div className="ck-splash" aria-hidden="true" />}
      <AnimatePresence>{menuOpen && <motion.div className="ck-menu-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="ck-menu-top"><a className="ck-brand" href={brand.href} aria-label={`${brand.name} home`}><img src="/ck-logo-cropped.png" alt="" /></a><button className="ck-menu-close" type="button" aria-label="Close navigation" onClick={() => setMenuOpen(false)}><X size={22} /></button></div><nav className="ck-menu-links" aria-label="Mobile navigation">{allNav.map((item) => <a href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav></motion.div>}</AnimatePresence>
    </div>
  </section>
}
function NavLink({ item }: { item: NavItem }) { return <a className="ck-nav-link" data-active={item.active || undefined} href={item.href}><span>{item.label}</span><span aria-hidden="true">{item.label}</span></a> }
