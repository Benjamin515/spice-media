import { motion } from "motion/react";
import { Camera, Heart, MapPin, Award, Users, Lightbulb } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import spiceLogo from "@/assets/e19e47b11408a3d86de918679f0cbe4f82cdc6c0.png";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Authentic Emotion",
      description:
        "We capture genuine moments and real connections, not posed perfection.",
    },
    {
      icon: Lightbulb,
      title: "Creative Vision",
      description:
        "Every project is approached with artistic intention and fresh perspective.",
    },
    {
      icon: Users,
      title: "Cultural Respect",
      description:
        "We honor traditions and communities through culturally aware storytelling.",
    },
    {
      icon: Award,
      title: "Professional Excellence",
      description:
        "Committed to delivering high-quality work on time, every time.",
    },
  ];

  const services = [
    {
      category: "Weddings",
      description:
        "From intimate ceremonies to grand celebrations, we document every precious moment of your special day.",
      coverage: [
        "Full day coverage",
        "Traditional & modern ceremonies",
        "Pre-wedding sessions",
        "Videography",
      ],
    },
    {
      category: "Cultural Ceremonies",
      description:
        "Specialized coverage of traditional events preserving heritage for future generations.",
      coverage: [
        "Ruracio ceremonies",
        "Community gatherings",
        "Cultural festivals",
        "Traditional rites",
      ],
    },
    {
      category: "Personal & Lifestyle",
      description:
        "Tailored portrait sessions that reflect your unique personality and style.",
      coverage: [
        "Studio portraits",
        "Outdoor sessions",
        "Lifestyle photography",
        "Professional headshots",
      ],
    },
    {
      category: "Corporate & Professional",
      description:
        "Clean, polished visual content for businesses and professionals.",
      coverage: [
        "Corporate events",
        "Business profiles",
        "Team photography",
        "Product photography",
      ],
    },
    {
      category: "Family & Milestones",
      description:
        "Capturing the bonds and transitions that define family life.",
      coverage: [
        "Family portraits",
        "Maternity shoots",
        "Newborn sessions",
        "Graduation photography",
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1588420635201-3a9e2a2a0a07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoZXIlMjBjYW1lcmElMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzc0MDY3NzIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Spice Media Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 text-white"
        >
          <h1 className="text-5xl md:text-7xl mb-6">About Spice Media</h1>
          <p className="text-xl md:text-2xl max-w-3xl text-gray-200">
            Photography & Videography Studio
          </p>
        </motion.div>
      </section>

      {/* Brand Statement */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-12">
            <img
              src={spiceLogo}
              alt="Spice Media"
              className="h-20 mx-auto mb-8"
            />
          </div>
          <h2 className="text-4xl md:text-5xl mb-8">Our Story</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            Based in Mitunguu, Meru County, Spice Media is a visual storytelling
            studio dedicated to capturing life's most meaningful moments with
            clarity, emotion, and intention.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed">
            From intimate personal sessions to large-scale events and
            professional productions, we deliver imagery that is both timeless
            and expressive.
          </p>
        </motion.div>
      </section>

      {/* Core Philosophy */}
      <section className="py-20 px-4 bg-[var(--spice-gray)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">Our Philosophy</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At its core, Spice Media is built on a simple idea: Every
              moment—whether personal, cultural, or professional—deserves to be
              documented with depth, respect, and artistic precision.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg text-center"
              >
                <value.icon
                  size={48}
                  className="mx-auto mb-4 text-[var(--spice-orange)]"
                />
                <h3 className="text-xl mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6">What We Do</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive photography and videography services tailored to your
            needs
          </p>
        </motion.div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.category}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow"
            >
              <h3 className="text-3xl mb-4 text-[var(--spice-orange)]">
                {service.category}
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                {service.description}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {service.coverage.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-gray-600"
                  >
                    <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Approach & Working Style */}
      <section className="py-20 px-4 bg-[var(--spice-black)] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl mb-6">Working Style</h2>
              <ul className="space-y-4 text-lg text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>Calm and professional presence on every shoot</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>Strong attention to detail and composition</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>
                    Adaptable to dynamic environments and changing conditions
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>Clear communication throughout the process</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl mb-6">Creative Approach</h2>
              <ul className="space-y-4 text-lg text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>Story-first mindset in every frame</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>Masterful use of natural light when possible</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>Balanced composition and thoughtful framing</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--spice-orange)] rounded-full mt-2" />
                  <span>Emphasis on real, unscripted moments</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Local Identity */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <MapPin
            size={64}
            className="mx-auto mb-6 text-[var(--spice-orange)]"
          />
          <h2 className="text-4xl md:text-5xl mb-6">Rooted in Meru</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            Spice Media draws deep inspiration from Meru County—its landscapes,
            cultural richness, and community-centered experiences. This local
            grounding allows us to authentically capture both modern and
            traditional narratives.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed">
            From the tea plantations to the shadows of Mount Kenya, from
            intimate family gatherings to grand cultural ceremonies, we
            understand the context and significance of every moment we capture.
          </p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-[var(--spice-gray)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Let's Create Together</h2>
          <p className="text-xl text-gray-600 mb-8">
            Whether it's a once-in-a-lifetime event or a simple, meaningful
            moment, Spice Media is committed to capturing it with care,
            creativity, and precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors"
            >
              Start a Conversation
            </a>
            <a
              href="/work"
              className="px-8 py-4 bg-white border border-gray-300 rounded hover:border-[var(--spice-orange)] transition-colors"
            >
              View Our Work
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
