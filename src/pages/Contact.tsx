import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { collections, img } from "@/data/products";

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thanks! Our team will call you back within 24 hours.");
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  const details = [
    { icon: Phone, label: "Call / WhatsApp", value: "+91 95491 95708", href: "tel:+919549195708" },
    { icon: Mail, label: "Email", value: "info@balajirailglass.com", href: "mailto:info@balajirailglass.com" },
    { icon: MapPin, label: "Workshop", value: "Industrial Area, Jaipur, Rajasthan" },
    { icon: Clock, label: "Open", value: "Mon – Sat · 9:00 AM to 8:00 PM" },
  ];

  return (
    <Layout>
      <section className="relative h-[40vh] min-h-[300px] -mt-16 md:-mt-20 overflow-hidden">
        <img
          src={img.installation}
          alt="Balaji Rail & Glass installation team on site"
          className="w-full h-full object-cover"
          width={1200}
          height={900}
        />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-white/70 mb-4">
            Free Site Visit &amp; Quote
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white">Contact Us</h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-full grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-6">
              Tell us about your railing or glass work
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
              Share your requirement and approximate running feet or square feet.
              We measure on site, share a written quotation and install with our
              own trained team.
            </p>

            <div className="space-y-6">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 border border-border flex items-center justify-center">
                    <d.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-muted-foreground mb-1">
                      {d.label}
                    </p>
                    {d.href ? (
                      <a href={d.href} className="text-foreground hover:text-primary transition-colors">
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-foreground">{d.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-linen p-6 md:p-10 space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" required className="rounded-none bg-background" />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" type="tel" required className="rounded-none bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" className="rounded-none bg-background" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="requirement">Requirement</Label>
              <select
                id="requirement"
                name="requirement"
                className="w-full h-10 px-3 text-sm bg-background border border-input"
                defaultValue={collections[0].name}
              >
                {collections.map((c) => (
                  <option key={c.id}>{c.name}</option>
                ))}
                <option>Other / Custom fabrication</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Details</Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Site location, approximate size, finish preference…"
                className="rounded-none bg-background"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full rounded-none py-6 text-sm tracking-[0.15em] uppercase btn-premium"
            >
              {submitting ? "Sending…" : "Request a Free Quote"}
            </Button>
          </motion.form>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
