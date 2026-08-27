"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Category = "All" | "Thali" | "South Indian" | "Biryani" | "Noodles" | "Street Food";

const ALL_IMAGES: { src: string; alt: string; label: string; category: Category }[] = [
  // Thali
  { src: "/client-images/vindhya-bhavan-vegetarian-thali-abu-dhabi.webp", alt: "North Indian vegetarian thali with curries, dal, rice, raita and gulab jamun at Vindhya Bhavan, Abu Dhabi", label: "Vegetarian Thali", category: "Thali" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-01.webp", alt: "Family thali at Vindhya Bhavan Restaurant, Abu Dhabi, with curries, dal, rice, roti and gulab jamun", label: "Family Thali", category: "Thali" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-04.webp", alt: "Deluxe vegetarian thali at Vindhya Bhavan, Mohammed Bin Zayed City, Abu Dhabi", label: "Deluxe Thali", category: "Thali" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-05.webp", alt: "Vegetarian thali close-up with rice, curries, dal and gulab jamun at Vindhya Bhavan, Mohammed Bin Zayed City", label: "Thali", category: "Thali" },
  // South Indian
  { src: "/client-images/vindhya-bhavan-masala-dosa-abu-dhabi.webp", alt: "Crispy masala dosa with sambar, tomato chutney and coconut chutney at Vindhya Bhavan Restaurant, Abu Dhabi", label: "Masala Dosa", category: "South Indian" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-14.webp", alt: "Plain dosa with sambar and chutneys at Vindhya Bhavan South Indian restaurant Abu Dhabi", label: "Plain Dosa", category: "South Indian" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-16.webp", alt: "Crispy dosa with coconut chutney at Vindhya Bhavan Restaurant, Mohammed Bin Zayed City", label: "Crispy Dosa", category: "South Indian" },
  // Biryani
  { src: "/client-images/vindhya-bhavan-veg-biryani-copper-abu-dhabi.webp", alt: "Vegetable dum biryani in hammered copper bowl at Vindhya Bhavan Restaurant, Abu Dhabi", label: "Veg Biryani", category: "Biryani" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-09.webp", alt: "Vegetable biryani in copper bowl at Vindhya Bhavan Restaurant Abu Dhabi", label: "Biryani in Copper", category: "Biryani" },
  // Noodles
  { src: "/client-images/vindhya-bhavan-veg-hakka-noodles-abu-dhabi.webp", alt: "Veg hakka noodles with vegetables at Vindhya Bhavan Restaurant, Mohammed Bin Zayed City, Abu Dhabi", label: "Veg Hakka Noodles", category: "Noodles" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-06.webp", alt: "Veg hakka noodles at Vindhya Bhavan pure vegetarian restaurant Abu Dhabi", label: "Hakka Noodles", category: "Noodles" },
  { src: "/gallery/vindhya-bhavan-vegetarian-food-abu-dhabi-08.webp", alt: "Veg noodles with spring onion and vegetables, top view, at Vindhya Bhavan pure vegetarian restaurant Abu Dhabi", label: "Noodles", category: "Noodles" },
  // Street Food
  { src: "/client-images/vindhya-bhavan-pav-bhaji-abu-dhabi.webp", alt: "Pav bhaji with buttered pav at Vindhya Bhavan Restaurant, Mohammed Bin Zayed City, Abu Dhabi", label: "Pav Bhaji", category: "Street Food" },
];

const CATEGORIES: Category[] = ["All", "Thali", "South Indian", "Biryani", "Noodles", "Street Food"];

const CATEGORY_COUNTS = Object.fromEntries(
  CATEGORIES.map((cat) => [
    cat,
    cat === "All" ? ALL_IMAGES.length : ALL_IMAGES.filter((img) => img.category === cat).length,
  ]),
) as Record<Category, number>;

export default function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [gridKey, setGridKey] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const filtered =
    activeCategory === "All" ? ALL_IMAGES : ALL_IMAGES.filter((img) => img.category === activeCategory);

  const handleCategoryChange = useCallback((cat: Category) => {
    setActiveCategory(cat);
    setGridKey((k) => k + 1);
    setActive(null);
  }, []);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i! > 0 ? i! - 1 : filtered.length - 1)),
    [filtered.length],
  );
  const next = useCallback(
    () => setActive((i) => (i! < filtered.length - 1 ? i! + 1 : 0)),
    [filtered.length],
  );

  useEffect(() => {
    if (active === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [active, close, prev, next]);

  return (
    <>
      {/* Category filter tabs */}
      <div
        className="flex flex-wrap gap-2 mb-8 justify-center"
        role="group"
        aria-label="Filter by food category"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            aria-pressed={activeCategory === cat}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[44px] ${
              activeCategory === cat
                ? "bg-maroon text-cream"
                : "bg-saffron/20 text-charcoal hover:bg-saffron/40"
            }`}
          >
            {cat}
            <span
              className={`ml-1.5 text-xs tabular-nums ${
                activeCategory === cat ? "text-cream/70" : "text-charcoal/50"
              }`}
            >
              {CATEGORY_COUNTS[cat]}
            </span>
          </button>
        ))}
      </div>

      {/* Image grid — key change triggers fade-in animation on category switch */}
      <div key={gridKey} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 gallery-grid-enter">
        {filtered.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setActive(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-charcoal/10 shadow-sm hover:shadow-lg transition-shadow focus-visible:outline-2 focus-visible:outline-maroon"
            aria-label={`View larger: ${img.label}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              priority={i === 0}
            />
            {/* Hover tint */}
            <div className="absolute inset-0 bg-maroon/0 group-hover:bg-maroon/10 transition-colors duration-300" />
            {/* Dish name label — slides up from bottom on hover */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/65 to-transparent px-3 pt-8 pb-3">
              <p className="text-white text-xs font-semibold truncate">{img.label}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={close}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
            touchStartY.current = e.touches[0].clientY;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || touchStartY.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            const dy = e.changedTouches[0].clientY - touchStartY.current;
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
              if (dx > 0) prev();
              else next();
            }
            touchStartX.current = null;
            touchStartY.current = null;
          }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); close(); }}
            className="absolute top-4 right-4 z-10 rounded-full bg-white/10 hover:bg-white/20 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 z-10 rounded-full bg-white/10 hover:bg-white/20 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 z-10 rounded-full bg-white/10 hover:bg-white/20 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>

          <div
            className="relative max-h-[90vh] max-w-[90vw] rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[active].src}
              alt={filtered[active].alt}
              width={1200}
              height={900}
              className="object-contain max-h-[90vh] max-w-[90vw]"
              priority
            />
          </div>

          {/* Caption */}
          <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1 pointer-events-none">
            <p className="text-white font-semibold text-sm">{filtered[active].label}</p>
            <p className="text-white/55 text-xs tabular-nums">
              {active + 1} / {filtered.length}
              {activeCategory !== "All" && <span className="ml-1.5">· {activeCategory}</span>}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
