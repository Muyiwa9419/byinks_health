import React, { useEffect, useMemo, useRef, useState } from "react";

/** Testimonials slider with autoplay, responsive, animations, and swipe support.
 *  Tailwind required.
 */

const TESTIMONIALS = [
  { id: "t1", name: "Amber Morales", role: "Product Designer", rating: 5, text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore fugiat sunt culpa officia." },
  { id: "t2", name: "Michael Stone", role: "Senior Trader", rating: 5, text: "Excellent experience — platform is intuitive and the battles are addictive. Highly recommend." },
  { id: "t3", name: "Sophia Reed", role: "Analyst", rating: 5, text: "Great community and real-time updates — my P/L improved after joining competitions here." },
  { id: "t4", name: "David Kim", role: "Quant", rating: 5, text: "Well-designed UX, smooth voting and transparent leaderboards. Very fair." },
  { id: "t5", name: "Nora Blake", role: "Investor", rating: 5, text: "I enjoy sponsoring battles — it’s exciting and the UI is slick. Support is responsive." }
];

export default function TestimonialsSection() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0); // starting slide index (0..maxStart)
  const [perPage, setPerPage] = useState(3); // items per view
  const [isPaused, setIsPaused] = useState(false);
  const autoplayMs = 5000;

  // responsive perPage
  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w < 640) setPerPage(1);
      else if (w < 1024) setPerPage(2);
      else setPerPage(3);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - perPage);

  // autoplay loop
  useEffect(() => {
    if (isPaused) return;
    const t = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, autoplayMs);
    return () => clearInterval(t);
  }, [maxIndex, isPaused]);

  // keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [maxIndex]);

  // swipe support
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let startX = 0;
    let moved = false;

    function onTouchStart(e) {
      startX = e.touches[0].clientX;
      moved = false;
      setIsPaused(true);
    }
    function onTouchMove(e) {
      const dx = e.touches[0].clientX - startX;
      if (Math.abs(dx) > 10) moved = true;
    }
    function onTouchEnd(e) {
      setIsPaused(false);
      if (!moved) return;
      const endX = e.changedTouches[0].clientX;
      const dx = endX - startX;
      if (dx > 40) prev();
      else if (dx < -40) next();
    }

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [maxIndex]);

  function prev() {
    setIndex((i) => (i === 0 ? maxIndex : i - 1));
    setIsPaused(true);
    // resume autoplay shortly after manual control
    setTimeout(() => setIsPaused(false), 2500);
  }
  function next() {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 2500);
  }

  // compute track transform in percent
  const slidePercent = 100 / perPage; // width per card percent
  const trackWidthPercent = (TESTIMONIALS.length * slidePercent);
  const translatePercent = -(index * slidePercent);

  // visible set for per-card animation
  const visibleSet = useMemo(() => {
    const s = new Set();
    for (let i = 0; i < perPage; i++) {
      const idx = index + i;
      if (idx < TESTIMONIALS.length) s.add(idx);
    }
    return s;
  }, [index, perPage]);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-slate-800">Patient Testimonials</h3>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl mx-auto">Pain itself is to be avoided because it can cause discomfort, and anyone who causes such harm is at fault.</p>
        </div>

        <div className="relative">
          {/* arrows */}
          <button
            onClick={prev}
            className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center"
            aria-label="previous"
          >
            <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6"/></svg>
          </button>

          <div
            ref={trackRef}
            className="overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                width: `${trackWidthPercent}%`,
                transform: `translateX(${translatePercent}%)`
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <article
                  key={t.id}
                  className="p-6"
                  style={{ width: `${slidePercent}%`, flex: `0 0 ${slidePercent}%` }}
                >
                  <div
                    className={`bg-green-50 rounded-xl p-6 h-full border border-green-100 shadow-sm transform transition-all duration-700`}
                    // animate opacity/translate when visible
                    style={{
                      opacity: visibleSet.has(i) ? 1 : 0.3,
                      transform: visibleSet.has(i) ? "translateY(0)" : "translateY(12px)",
                    }}
                  >
                    <div className="flex items-start gap-4 mb-3">
                      <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center font-semibold">{t.name.split(" ").map(s=>s[0]).slice(0,2).join("")}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-slate-900">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.role}</div>
                      </div>
                      <div className="text-sm text-yellow-400">
                        {Array.from({length: t.rating}).map((_, sidx) => (
                          <svg key={sidx} className="inline-block w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.184c.969 0 1.371 1.24.588 1.81l-3.39 2.462a1 1 0 00-.364 1.118l1.287 3.974c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.39 2.462c-.784.57-1.838-.197-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.603 9.4c-.783-.57-.38-1.81.588-1.81h4.184a1 1 0 00.95-.69L9.05 2.927z"/></svg>
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">{t.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            onClick={next}
            className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center"
            aria-label="next"
          >
            <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        {/* dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: Math.max(1, TESTIMONIALS.length - perPage + 1) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-colors ${i === index ? "bg-slate-800" : "bg-slate-300"}`}
              aria-label={`go to slide ${i+1}`}
            />
          ))}
        </div>

        {/* CTA ribbon */}
        <div className="mt-10 bg-gradient-to-r from-[#A51E17] to-[#9A2A20] text-white rounded-lg overflow-hidden p-6 flex items-center justify-between">
          <div>
            <h4 className="text-xl font-bold">Get Every Single Updates Here.</h4>
            <p className="text-sm text-white/90 mt-1">Subscribe for news, tournaments and special prize pools.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-white/80" />
              <div className="w-3 h-3 rounded-full bg-white/40" />
            </div>

            <button className="ml-4 bg-white text-[#B3330C] px-4 py-2 rounded-full font-semibold">Subscribe</button>
          </div>
        </div>

        {/* blog/news cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map((n) => (
            <article key={n} className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="h-40 bg-gray-100" />
              <div className="p-4">
                <div className="text-xs text-slate-400">25, February, 2019</div>
                <h5 className="mt-2 font-semibold text-slate-900">If you find your self constantly book marking and health sections</h5>
                <p className="text-sm text-slate-600 mt-2">Read more</p>
                <div className="text-xs text-slate-400 mt-2">5 hours ago</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
