import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* Once the pinned sequence finishes (progress === 1), GSAP releases
          the pin and normal scrolling continues straight into this. */}
      <section className="relative flex min-h-[70vh] flex-col items-center justify-center gap-8 bg-brown-950 px-6 py-32 text-center">
        <p className="text-[13px] uppercase tracking-widest2 text-rajma-500">
          Born Roots
        </p>
        <h2 className="max-w-2xl font-display text-4xl italic leading-tight text-cream-100 md:text-5xl">
          Built the same way, every single time.
        </h2>
        <p className="max-w-md text-[15px] leading-relaxed text-cream-300">
          No shortcuts in the rice, no rushing the rajma. Order the bowl that
          took six layers and six hours to get right.
        </p>
        <button className="mt-2 rounded-full border border-beige-400/40 px-8 py-3 text-[13px] uppercase tracking-widest2 text-cream-100 transition-colors hover:border-beige-400 hover:bg-beige-400/10">
          Order your bowl
        </button>
      </section>

      <footer className="border-t border-beige-400/10 px-6 py-8 text-center text-[12px] uppercase tracking-widest2 text-cream-300/60">
        © {new Date().getFullYear()} Born Roots — Rajma. Redefined.
      </footer>
    </main>
  );
}
