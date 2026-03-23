import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Check, ArrowRight, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const packages = [
    {
      name: 'Portrait Session',
      price: 'KSh 15,000',
      duration: '1-2 hours',
      description: 'Perfect for personal portraits, headshots, and lifestyle photography',
      features: [
        '1-2 hour photo session',
        'Studio or outdoor location',
        '30+ edited high-resolution photos',
        'Online gallery delivery',
        'Personal usage rights',
        'Wardrobe consultation'
      ],
      popular: false
    },
    {
      name: 'Event Coverage',
      price: 'From KSh 25,000',
      duration: '4-6 hours',
      description: 'Ideal for birthdays, parties, church events, and celebrations',
      features: [
        '4-6 hours coverage',
        'Single photographer',
        '100+ edited photos',
        'Online gallery',
        'Key moments coverage',
        '2-week delivery'
      ],
      popular: false
    },
    {
      name: 'Wedding Package',
      price: 'From KSh 80,000',
      duration: 'Full day',
      description: 'Comprehensive wedding day coverage from start to finish',
      features: [
        '8-12 hours coverage',
        'Two photographers',
        '500+ edited photos',
        'Engagement session included',
        'Online gallery',
        'USB drive with all files',
        'Custom wedding album (optional)',
        '4-week delivery'
      ],
      popular: true
    },
    {
      name: 'Cultural Ceremony',
      price: 'From KSh 50,000',
      duration: 'Flexible',
      description: 'Specialized coverage for Ruracio and traditional ceremonies',
      features: [
        'Flexible hours coverage',
        'Cultural sensitivity approach',
        '300+ edited photos',
        'Traditional & modern moments',
        'Family group photos',
        'Online gallery',
        '3-week delivery'
      ],
      popular: false
    },
    {
      name: 'Corporate Package',
      price: 'From KSh 30,000',
      duration: 'Half/Full day',
      description: 'Professional photography for businesses and corporate events',
      features: [
        'Corporate event coverage',
        'Professional headshots',
        'Team photography',
        'Product photography',
        'Commercial usage rights',
        'Fast turnaround (1 week)'
      ],
      popular: false
    },
    {
      name: 'Family Session',
      price: 'KSh 20,000',
      duration: '2-3 hours',
      description: 'Capturing your family bonds and connections',
      features: [
        '2-3 hour session',
        'Outdoor or studio',
        '50+ edited photos',
        'Multiple family combinations',
        'Natural interaction focus',
        'Online gallery',
        '2-week delivery'
      ],
      popular: false
    }
  ];

  const addOns = [
    { name: 'Videography Package', price: 'From KSh 40,000' },
    { name: 'Drone Footage', price: 'KSh 15,000' },
    { name: 'Same-Day Edit', price: 'KSh 20,000' },
    { name: 'Additional Hours', price: 'KSh 5,000/hour' },
    { name: 'Extra Photographer', price: 'KSh 10,000' },
    { name: 'Custom Photo Album', price: 'From KSh 25,000' },
    { name: 'Canvas Prints', price: 'From KSh 5,000' },
    { name: 'Rush Delivery (1 week)', price: 'KSh 10,000' }
  ];

  const faqs = [
    {
      question: 'What\'s included in the quoted price?',
      answer: 'Our prices include photography time, professional editing, color correction, and online gallery delivery. Additional services like videography, albums, or prints are quoted separately.'
    },
    {
      question: 'How long does it take to receive photos?',
      answer: 'Standard delivery is 2-4 weeks depending on the package. We offer rush delivery for an additional fee if you need photos sooner.'
    },
    {
      question: 'Do you travel outside Meru County?',
      answer: 'Yes! We serve clients across Kenya. Travel fees may apply for locations outside Meru County, which will be discussed during consultation.'
    },
    {
      question: 'Can we customize a package?',
      answer: 'Absolutely! Our packages are flexible starting points. We\'re happy to create a custom package that fits your specific needs and budget.'
    },
    {
      question: 'What\'s your payment policy?',
      answer: 'We require a 50% deposit to secure your date, with the balance due on the day of the event. We accept M-Pesa, bank transfer, and cash.'
    },
    {
      question: 'What happens if you\'re sick on my event day?',
      answer: 'We have backup photographers on call for emergencies. Your event will always be covered by a professional photographer.'
    },
    {
      question: 'Do you provide RAW files?',
      answer: 'We provide professionally edited high-resolution JPEGs. RAW files can be provided for an additional fee upon request.'
    },
    {
      question: 'Can we request specific shots?',
      answer: 'Yes! We encourage you to share a shot list and Pinterest board. We\'ll do our best to capture all requested moments while staying true to our documentary style.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 px-4 bg-[var(--spice-gray)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl mb-6">Pricing & Packages</h1>
            <p className="text-xl text-gray-600">
              Transparent, fair pricing for exceptional photography services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-white rounded-lg p-8 shadow-sm hover:shadow-xl transition-shadow ${
                pkg.popular ? 'border-2 border-[var(--spice-orange)]' : 'border border-gray-200'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[var(--spice-orange)] text-white px-4 py-1 rounded-full text-sm">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl mb-2">{pkg.name}</h3>
              <div className="text-3xl mb-2 text-[var(--spice-orange)]">{pkg.price}</div>
              <div className="text-sm text-gray-500 mb-4">{pkg.duration}</div>
              <p className="text-gray-600 mb-6">{pkg.description}</p>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check size={20} className="text-[var(--spice-orange)] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className="block w-full text-center px-6 py-3 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors"
              >
                Book Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Add-Ons */}
      <section className="py-20 px-4 bg-[var(--spice-gray)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl mb-4">Add-Ons & Extras</h2>
            <p className="text-xl text-gray-600">
              Enhance your package with additional services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white p-6 rounded-lg text-center"
              >
                <h3 className="mb-2">{addon.name}</h3>
                <div className="text-xl text-[var(--spice-orange)]">{addon.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <HelpCircle size={48} className="mx-auto mb-4 text-[var(--spice-orange)]" />
          <h2 className="text-4xl mb-4">Frequently Asked Questions</h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="pr-4">{faq.question}</span>
                <ArrowRight
                  size={20}
                  className={`flex-shrink-0 transition-transform ${
                    openFaq === index ? 'rotate-90' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-[var(--spice-black)] text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Have Questions?</h2>
          <p className="text-xl text-gray-300 mb-8">
            We're happy to discuss your specific needs and create a custom package
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors"
          >
            Get a Custom Quote <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
