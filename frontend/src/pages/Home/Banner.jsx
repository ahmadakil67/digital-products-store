import React, { useEffect, useMemo, useRef, useState } from "react";
import banner_1 from "../../assets/banner_1.webp";
import banner_2 from "../../assets/banner_2.webp";
import banner_3 from "../../assets/banner_3.png";
import banner_4 from "../../assets/banner_4.webp";

export default function Banner() {
  const images = useMemo(() => [banner_1, banner_2, banner_3, banner_4], []);
  const [i, setI] = useState(0);
  const timer = useRef(null);
  
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (prefersReduced) return;
    timer.current = setInterval(() => setI((p) => (p + 1) % images.length), 5000);
    return () => clearInterval(timer.current);
  }, [images.length, prefersReduced]);

  const goTo = (idx) => setI(idx % images.length);
  const next = () => goTo(i + 1);
  const prev = () => goTo((i - 1 + images.length) % images.length);

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_10%_10%,#e6f0ff_0%,transparent_60%),radial-gradient(60%_50%_at_90%_20%,#eef7ff_0%,transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            Discover, Buy & Download <br />
            <span className="text-blue-600">Digital Products</span>
          </h1>

          <p className="text-gray-600 text-lg max-w-md mx-auto md:mx-0">
            Explore eBooks, courses, and premium software — instant access with secure checkout.
          </p>

          <div className="flex justify-center md:justify-start gap-4 pt-3">
            <a
              href="/products"
              className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg shadow hover:bg-blue-700 active:scale-[.98] transition"
            >
              Browse Products
            </a>
            <a
              href="/about"
              className="border border-blue-600 text-blue-600 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="flex-1 w-full">
          <div
            className="relative w-full rounded-2xl shadow-lg overflow-hidden select-none"
            role="region"
            aria-roledescription="carousel"
            aria-label="Store banners"
          >
            <div className="relative w-full aspect-3/2 bg-white">
              {images.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt=""
                  loading={idx === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                    i === idx ? "opacity-100" : "opacity-0"
                  }`}
                  draggable={false}
                />
              ))}
            </div>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white backdrop-blur p-2 shadow"
              aria-label="Previous banner"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white backdrop-blur p-2 shadow"
              aria-label="Next banner"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === idx ? "w-6 bg-blue-600" : "w-2.5 bg-white/70 hover:bg-white"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
