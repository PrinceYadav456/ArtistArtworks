import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const ARTISTS = [
  {
    id: 1,
    name: "Priya Mehra",
    specialty: "Oil · Peacock Motifs",
    bio: "Known for luminous oil paintings capturing the iridescent beauty of peacocks within classical Indian spaces.",
    photo: "https://picsum.photos/seed/artistA/400/530",
    artworks: [
      { src: "https://picsum.photos/seed/pA1/300/400", title: "Eternal Plume",  price: "₹42,000", category: "Painting"   },
      { src: "https://picsum.photos/seed/pA2/300/400", title: "Monsoon Tail",   price: "₹38,500", category: "Painting"   },
      { src: "https://picsum.photos/seed/pA3/300/400", title: "Indigo Court",   price: "₹55,000", category: "Scenery"    },
      { src: "https://picsum.photos/seed/pA4/300/400", title: "Golden Fan",     price: "₹29,000", category: "Drawing"    },
    ],
  },
  {
    id: 2,
    name: "Rohan Varma",
    specialty: "Watercolor · Nature",
    bio: "Rohan dissolves the line between realism and abstraction through luminous, layered washes of pigment.",
    photo: "https://picsum.photos/seed/artistB/400/530",
    artworks: [
      { src: "https://picsum.photos/seed/pB1/300/400", title: "River Mist",    price: "₹22,000", category: "Scenery"    },
      { src: "https://picsum.photos/seed/pB2/300/400", title: "Verdant Hush",  price: "₹31,000", category: "Painting"   },
      { src: "https://picsum.photos/seed/pB3/300/400", title: "Paper Rain",    price: "₹18,500", category: "Drawing"    },
      { src: "https://picsum.photos/seed/pB4/300/400", title: "Bloom Echo",    price: "₹26,000", category: "Painting"   },
    ],
  },
  {
    id: 3,
    name: "Leila Kapoor",
    specialty: "Acrylic · Mythology",
    bio: "Leila builds textured, layered narratives drawn from ancient South Asian mythology using acrylic and collage.",
    photo: "https://picsum.photos/seed/artistC/400/530",
    artworks: [
      { src: "https://picsum.photos/seed/pC1/300/400", title: "Kali Dusk",     price: "₹67,000", category: "Painting"   },
      { src: "https://picsum.photos/seed/pC2/300/400", title: "Lotus Memory",  price: "₹44,000", category: "Scenery"    },
      { src: "https://picsum.photos/seed/pC3/300/400", title: "Sacred Ash",    price: "₹39,500", category: "Sculpture"  },
      { src: "https://picsum.photos/seed/pC4/300/400", title: "Fire Myth",     price: "₹52,000", category: "Painting"   },
    ],
  },
  {
    id: 4,
    name: "Arjun Nair",
    specialty: "Digital · Surrealism",
    bio: "Arjun merges traditional painting with digital surrealism to produce hyper-real dreamscapes on the edge of memory.",
    photo: "https://picsum.photos/seed/artistD/400/530",
    artworks: [
      { src: "https://picsum.photos/seed/pD1/300/400", title: "Glass City",    price: "₹34,000", category: "Drawing"    },
      { src: "https://picsum.photos/seed/pD2/300/400", title: "Neon Sorrow",   price: "₹48,000", category: "Painting"   },
      { src: "https://picsum.photos/seed/pD3/300/400", title: "Chrome Dawn",   price: "₹61,000", category: "Scenery"    },
      { src: "https://picsum.photos/seed/pD4/300/400", title: "Pixel Wound",   price: "₹27,500", category: "Sculpture"  },
    ],
  },
];

const CATEGORY_COLOR = {
  Painting:  "bg-amber-100 text-amber-800",
  Scenery:   "bg-emerald-100 text-emerald-800",
  Drawing:   "bg-sky-100 text-sky-800",
  Sculpture: "bg-rose-100 text-rose-800",
};

/* ─────────────────────────────────────────────
   HOOK – window width
───────────────────────────────────────────── */
function useWindowWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  useEffect(() => {
    const fn = () => setWidth(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return width;
}

/* ─────────────────────────────────────────────
   ARTWORK CARD
───────────────────────────────────────────── */
function ArtworkCard({ artwork, angle, radius, cardW, cardH, onHover, isHovered }) {
  return (
    <div
      className="absolute"
      style={{
        width: cardW,
        height: cardH,
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      {/* Polaroid wrapper */}
      <div
        className={`
          relative w-full h-full bg-white flex flex-col
          transition-shadow duration-300
          ${isHovered
            ? "shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
            : "shadow-[0_10px_36px_rgba(0,0,0,0.18)]"}
        `}
        style={{ padding: 6, paddingBottom: 28, boxSizing: "border-box" }}
      >
        {/* Artwork image */}
        <img
          src={artwork.src}
          alt={artwork.title}
          className="w-full flex-1 object-cover block"
        />

        {/* Hover overlay */}
        <div
          className={`
            absolute inset-0 flex flex-col justify-end
            bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent
            transition-opacity duration-300 ease-in-out
            ${isHovered ? "opacity-100" : "opacity-0"}
          `}
          style={{ bottom: 28 }}
        >
          <div className="px-3 pb-3 flex flex-col gap-1">
            {/* Category badge */}
            <span
              className={`
                self-start text-[0.55rem] font-semibold tracking-widest uppercase
                px-2 py-0.5 rounded-full
                ${CATEGORY_COLOR[artwork.category] ?? "bg-stone-200 text-stone-700"}
              `}
            >
              {artwork.category}
            </span>
            {/* Title */}
            <p
              className="text-white text-xs font-medium tracking-wide leading-tight m-0"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "0.8rem" }}
            >
              {artwork.title}
            </p>
            {/* Price */}
            <p
              className="text-amber-300 font-semibold m-0"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "0.85rem", letterSpacing: "0.04em" }}
            >
              {artwork.price}
            </p>
          </div>
        </div>

        {/* Bottom label (visible when not hovered) */}
        <p
          className={`
            absolute bottom-0 left-0 right-0 text-center
            text-[#9A9287] m-0 transition-opacity duration-300
            ${isHovered ? "opacity-0" : "opacity-100"}
          `}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "0.6rem",
            letterSpacing: "0.08em",
            paddingBottom: 7,
          }}
        >
          {artwork.title}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function ArtistGallery() {
  const width    = useWindowWidth();
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;

  /* Carousel geometry */
  const cardW  = isMobile ? Math.min(108, width * 0.27) : isTablet ? 148 : 188;
  const cardH  = Math.round(cardW * 1.42);
  const radius = isMobile ? Math.min(155, width * 0.35) : isTablet ? 205 : 265;

  const [artistIdx,  setArtistIdx]  = useState(0);
  const [animKey,    setAnimKey]    = useState(0);
  const [slideDir,   setSlideDir]   = useState(1);
  const [hoveredIdx, setHoveredIdx] = useState(null); // index of hovered card

  const artist   = ARTISTS[artistIdx];
  const artworks = artist.artworks;
  const N        = artworks.length;

  /* ── Continuous rotation via RAF + DOM ref ── */
  const spinnerRef = useRef(null);
  const angleRef   = useRef(0);
  const rafRef     = useRef(null);
  const pausedRef  = useRef(false);

  useEffect(() => {
    const loop = () => {
      if (!pausedRef.current) {
        angleRef.current += 0.24;
        if (spinnerRef.current)
          spinnerRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* Pause / resume on card hover */
  useEffect(() => {
    pausedRef.current = hoveredIdx !== null;
  }, [hoveredIdx]);

  /* ── Artist change ── */
  const lastChangeAt = useRef(0);
  const changeArtist = useCallback((delta) => {
    const now = Date.now();
    if (now - lastChangeAt.current < 900) return;
    const next = artistIdx + delta;
    if (next < 0 || next >= ARTISTS.length) return;
    lastChangeAt.current = now;
    setSlideDir(delta);
    setHoveredIdx(null);
    setArtistIdx(next);
    setAnimKey((k) => k + 1);
  }, [artistIdx]);

  const jumpTo = useCallback((i) => {
    if (i === artistIdx) return;
    setSlideDir(i > artistIdx ? 1 : -1);
    setHoveredIdx(null);
    setArtistIdx(i);
    setAnimKey((k) => k + 1);
  }, [artistIdx]);

  /* ── Wheel scroll ── */
  const wrapRef = useRef(null);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fn = (e) => { e.preventDefault(); changeArtist(e.deltaY > 0 ? 1 : -1); };
    el.addEventListener("wheel", fn, { passive: false });
    return () => el.removeEventListener("wheel", fn);
  }, [changeArtist]);

  /* ── Touch swipe (vertical) ── */
  const touchY = useRef(null);
  const onTouchStart = (e) => { touchY.current = e.touches[0].clientY; };
  const onTouchEnd   = (e) => {
    if (touchY.current === null) return;
    const dy = touchY.current - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 45) changeArtist(dy > 0 ? 1 : -1);
    touchY.current = null;
  };

  const slideFrom = slideDir > 0 ? "translateY(38px)" : "translateY(-38px)";

  return (
    <div
      ref={wrapRef}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className={`
        relative overflow-hidden select-none
        ${isMobile ? "flex flex-col" : "flex flex-row"}
        w-full min-h-screen
      `}
      style={{ background: "#EDEAE2" }}
    >
      {/* ── Fonts + keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');

        @keyframes artistSlide {
          from { opacity:0; transform:${slideFrom}; }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes carouselIn {
          from { opacity:0; transform:scale(.86); }
          to   { opacity:1; transform:scale(1); }
        }
        @keyframes breathe {
          0%,100% { opacity:.4; } 50% { opacity:.95; }
        }
        .anim-artist-slide { animation: artistSlide .58s cubic-bezier(.22,1,.36,1) both; }
        .anim-fade-up      { animation: fadeUp .55s ease .12s both; }
        .anim-carousel-in  { animation: carouselIn .48s ease both; }
        .anim-breathe      { animation: breathe 2.8s ease-in-out infinite; }
      `}</style>

      {/* ══════════════════════════════════════
          LEFT — Artist portrait
      ══════════════════════════════════════ */}
      <div
        className={`
          flex flex-col items-center justify-center flex-shrink-0
          ${isMobile
            ? "w-full pt-10 pb-6 px-5"
            : isTablet
            ? "w-[44%] py-8 pl-10 pr-6"
            : "w-[38%] py-8 pl-16 pr-8"
          }
        `}
      >
        {/* Polaroid */}
        <div
          key={`photo-${animKey}`}
          className={`
            anim-artist-slide bg-white
            shadow-[0_8px_48px_rgba(0,0,0,0.13),0_1px_6px_rgba(0,0,0,0.06)]
            ${isMobile ? "w-[clamp(150px,50vw,200px)]" : isTablet ? "w-[220px]" : "w-[265px]"}
          `}
          style={{ padding: isMobile ? "8px 8px 30px" : "12px 12px 46px" }}
        >
          <img
            src={artist.photo}
            alt={artist.name}
            className="w-full block object-cover"
            style={{ aspectRatio: "3/4", filter: "grayscale(100%) contrast(1.07)" }}
          />
        </div>

        {/* Info */}
        <div
          key={`info-${animKey}`}
          className="anim-fade-up text-center mt-5 flex flex-col items-center gap-1"
        >
          <h2
            className={`
              font-normal tracking-wide text-[#2C2A24] m-0
              ${isMobile ? "text-[1.3rem]" : isTablet ? "text-[1.45rem]" : "text-[1.7rem]"}
            `}
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {artist.name}
          </h2>

          <p
            className="italic tracking-[.12em] text-[#9A9287] m-0 text-[0.78rem]"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {artist.specialty}
          </p>

          {!isMobile && (
            <p
              className="italic text-[#7A7570] max-w-[240px] mt-3 leading-[1.72] text-[0.86rem] m-0"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {artist.bio}
            </p>
          )}
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-5">
          {ARTISTS.map((a, i) => (
            <button
              key={i}
              onClick={() => jumpTo(i)}
              aria-label={`View ${a.name}`}
              className={`
                w-[7px] h-[7px] rounded-full border-none outline-none cursor-pointer p-0
                transition-all duration-300 hover:scale-[1.6]
                ${i === artistIdx ? "bg-[#2C2A24] scale-[1.45]" : "bg-[#C5C0B8]"}
              `}
            />
          ))}
        </div>

        {/* Scroll hint */}
        <p
          className={`
            anim-breathe mt-4 tracking-[.22em] uppercase text-[#AEA89E] text-[0.67rem] m-0
          `}
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {isMobile ? "Swipe up · next artist" : "Scroll · browse artists"}
        </p>

        {/* Counter */}
        <p
          className="text-[#C5C0B8] tracking-[.18em] text-[0.7rem] mt-2 m-0"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {String(artistIdx + 1).padStart(2, "0")} / {String(ARTISTS.length).padStart(2, "0")}
        </p>
      </div>

      {/* ══════════════════════════════════════
          RIGHT — 3-D carousel
      ══════════════════════════════════════ */}
      <div
        className={`
          relative flex items-center justify-center flex-1
          ${isMobile ? "min-h-[52svh]" : "min-h-screen"}
        `}
      >
        {/* Radial vignette */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background:
              "radial-gradient(ellipse 68% 68% at 50% 50%, transparent 36%, #EDEAE2 100%)",
          }}
        />

        {/* Hover tooltip — shown above stage when hovering */}
        {hoveredIdx !== null && (
          <div
            className="
              absolute top-[10%] left-1/2 -translate-x-1/2
              z-20 pointer-events-none
              flex flex-col items-center gap-1
            "
            style={{ animation: "fadeUp .25s ease both" }}
          >
            <span
              className={`
                text-[0.6rem] font-semibold tracking-widest uppercase
                px-3 py-1 rounded-full
                ${CATEGORY_COLOR[artworks[hoveredIdx]?.category] ?? "bg-stone-200 text-stone-700"}
              `}
            >
              {artworks[hoveredIdx]?.category}
            </span>
            <p
              className="text-[#2C2A24] text-[1rem] font-normal m-0 tracking-wide"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {artworks[hoveredIdx]?.title}
            </p>
            <p
              className="text-amber-700 font-semibold m-0 text-[0.9rem]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {artworks[hoveredIdx]?.price}
            </p>
          </div>
        )}

        {/* 3-D stage */}
        <div
          key={`carousel-${animKey}`}
          className="anim-carousel-in z-[5]"
          style={{
            perspective: isMobile ? 650 : isTablet ? 900 : 1150,
            perspectiveOrigin: "50% 50%",
            width: cardW,
            height: cardH,
          }}
        >
          {/* Spinner — mutated by RAF, never React-re-renders */}
          <div
            ref={spinnerRef}
            className="relative w-full h-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {artworks.map((aw, i) => (
              <ArtworkCard
                key={`${artistIdx}-${i}`}
                artwork={aw}
                angle={(360 / N) * i}
                radius={radius}
                cardW={cardW}
                cardH={cardH}
                isHovered={hoveredIdx === i}
                onHover={(val) => setHoveredIdx(val ? i : null)}
              />
            ))}
          </div>
        </div>

        {/* "N works" label */}
        <div
          key={`lbl-${animKey}`}
          className="absolute bottom-[8%] left-1/2 -translate-x-1/2 z-[15]"
          style={{ animation: "fadeUp .6s ease .25s both" }}
        >
          <p
            className="text-[#AEA89E] tracking-[.2em] uppercase text-[0.68rem] m-0"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {N} works in collection
          </p>
        </div>

        {/* Vertical artist name (desktop) */}
        {!isMobile && (
          <div
            key={`vtxt-${animKey}`}
            className="absolute right-[4%] top-1/2 -translate-y-1/2 z-[15] rotate-90"
            style={{ animation: "fadeUp .7s ease .3s both", transformOrigin: "center center" }}
          >
            <p
              className="italic tracking-[.25em] uppercase text-[#C5C0B8] text-[0.67rem] whitespace-nowrap m-0"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {artist.name}
            </p>
          </div>
        )}

        {/* Prev / Next (desktop) */}
        {!isMobile && artistIdx > 0 && (
          <button
            onClick={() => changeArtist(-1)}
            className="
              absolute left-6 top-1/2 -translate-y-1/2 z-20
              flex flex-col items-center gap-0.5 bg-transparent border-none
              cursor-pointer opacity-50 hover:opacity-100 transition-opacity duration-200
              p-2
            "
          >
            <span className="text-[1.4rem] text-[#6E6A62] leading-none">↑</span>
            <span
              className="text-[0.58rem] tracking-[.2em] text-[#6E6A62] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Prev
            </span>
          </button>
        )}
        {!isMobile && artistIdx < ARTISTS.length - 1 && (
          <button
            onClick={() => changeArtist(1)}
            className="
              absolute left-6 bottom-[12%] z-20
              flex flex-col items-center gap-0.5 bg-transparent border-none
              cursor-pointer opacity-50 hover:opacity-100 transition-opacity duration-200
              p-2
            "
          >
            <span
              className="text-[0.58rem] tracking-[.2em] text-[#6E6A62] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Next
            </span>
            <span className="text-[1.4rem] text-[#6E6A62] leading-none">↓</span>
          </button>
        )}
      </div>
    </div>
  );
}