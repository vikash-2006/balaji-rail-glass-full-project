import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Layout } from "@/components/Layout";
import { galleryImages, img } from "@/data/products";

const Gallery = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] -mt-16 md:-mt-20 overflow-hidden">
        <img
          src={img.projectFacade}
          alt="Balaji Rail & Glass completed railing and glazing projects"
          className="w-full h-full object-cover"
          width={1200}
          height={900}
        />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-white/70 mb-4">
            Our Work
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">Gallery</h1>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 md:py-24">
        <div className="container-full">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 [column-fill:_balance]">
            {galleryImages.map((item, index) => (
              <motion.button
                key={item.src + index}
                type="button"
                onClick={() => setActive(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
                className="group relative mb-4 md:mb-6 block w-full overflow-hidden break-inside-avoid text-left"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300" />
                <span className="absolute bottom-3 left-3 right-3 text-xs tracking-wide text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.caption}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <button
              className="absolute top-6 right-6 p-2 text-white/80 hover:text-white"
              aria-label="Close image"
              onClick={() => setActive(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <figure className="max-w-5xl w-full">
              <img
                src={galleryImages[active].src}
                alt={galleryImages[active].caption}
                className="w-full max-h-[80vh] object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-white/70">
                {galleryImages[active].caption}
              </figcaption>
            </figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;
