import { motion } from 'motion/react';
import { Link } from 'react-router';
import { 
  Heart, Users, Briefcase, Camera, Baby, Calendar, 
  Church, Video, ArrowRight, Check 
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Services() {
  const services = [
    {
      icon: Heart,
      title: 'Wedding Photography',
      description: 'Complete wedding day coverage capturing every precious moment from preparation to celebration.',
      image: 'https://images.unsplash.com/photo-1730190264542-80065479115f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwQWZyaWNhbiUyMG91dGRvb3IlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MDY3NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Full day coverage (8-12 hours)',
        'Pre-wedding engagement session',
        'Traditional & modern ceremonies',
        'High-resolution edited photos',
        'Online gallery delivery',
        'Optional videography package'
      ]
    },
    {
      icon: Users,
      title: 'Cultural Ceremonies',
      description: 'Specialized documentation of traditional events with cultural awareness and respect.',
      image: 'https://images.unsplash.com/photo-1769877819885-ba5c85cd00ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY3VsdHVyYWwlMjBjZXJlbW9ueSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Ruracio (dowry ceremonies)',
        'Community gatherings',
        'Cultural festivals',
        'Traditional rites coverage',
        'Respectful documentation',
        'Family archive packages'
      ]
    },
    {
      icon: Camera,
      title: 'Portrait Photography',
      description: 'Professional portrait sessions that capture personality, style, and authentic expression.',
      image: 'https://images.unsplash.com/photo-1598122666068-59b41e0a3193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwb3J0cmFpdCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Studio portrait sessions',
        'Outdoor lifestyle shoots',
        'Professional headshots',
        'Personal branding photos',
        'Wardrobe consultation',
        'Retouching included'
      ]
    },
    {
      icon: Briefcase,
      title: 'Corporate & Professional',
      description: 'Polished visual content for businesses, professionals, and corporate events.',
      image: 'https://images.unsplash.com/photo-1739300293504-234817eead52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY29ycG9yYXRlJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MDY3NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Corporate events coverage',
        'Executive headshots',
        'Team photography',
        'Conference documentation',
        'Product photography',
        'Company profile images'
      ]
    },
    {
      icon: Users,
      title: 'Family Photography',
      description: 'Capturing the bonds, love, and connections that define your family.',
      image: 'https://images.unsplash.com/photo-1577897113176-6888367369bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFtaWx5JTIwcG9ydHJhaXQlMjBoYXBweXxlbnwxfHx8fDE3NzQwNjc3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Family portrait sessions',
        'Extended family gatherings',
        'Multi-generational photos',
        'Outdoor & studio options',
        'Natural interaction focus',
        'Print-ready files'
      ]
    },
    {
      icon: Baby,
      title: 'Milestone Photography',
      description: 'Documenting life\'s important transitions and celebrations.',
      image: 'https://images.unsplash.com/photo-1598622443054-499119043e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQwMTg5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Maternity sessions',
        'Newborn photography',
        'Birthday celebrations',
        'Graduation shoots',
        'Anniversary sessions',
        'Coming-of-age events'
      ]
    },
    {
      icon: Calendar,
      title: 'Event Coverage',
      description: 'Comprehensive documentation of your special occasions and celebrations.',
      image: 'https://images.unsplash.com/photo-1598622443054-499119043e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQwMTg5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Birthday parties',
        'Funeral services',
        'Community events',
        'Fundraisers & galas',
        'Sports events',
        'School functions'
      ]
    },
    {
      icon: Video,
      title: 'Videography Services',
      description: 'Cinematic video storytelling that brings your moments to life.',
      image: 'https://images.unsplash.com/photo-1588420635201-3a9e2a2a0a07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoZXIlMjBjYW1lcmElMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzc0MDY3NzIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: [
        'Wedding films',
        'Event highlights',
        'Promotional videos',
        'Documentary coverage',
        'Drone footage (available)',
        'Professional editing'
      ]
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Inquiry',
      description: 'Reach out via contact form, WhatsApp, or phone to discuss your project'
    },
    {
      step: '02',
      title: 'Consultation',
      description: 'We\'ll discuss your vision, requirements, and provide a detailed quote'
    },
    {
      step: '03',
      title: 'Planning',
      description: 'Finalize details, timeline, location, and any special requirements'
    },
    {
      step: '04',
      title: 'Photo Session',
      description: 'Professional coverage with attention to every important moment'
    },
    {
      step: '05',
      title: 'Editing',
      description: 'Careful selection and expert post-production of your images'
    },
    {
      step: '06',
      title: 'Delivery',
      description: 'Receive your high-resolution photos via secure online gallery'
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
            <h1 className="text-5xl md:text-6xl mb-6">Our Services</h1>
            <p className="text-xl text-gray-600">
              Comprehensive photography and videography solutions for every moment that matters
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-lg mb-6 aspect-[4/3]">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <service.icon size={40} className="text-white mb-2" />
                  <h3 className="text-2xl text-white">{service.title}</h3>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={20} className="text-[var(--spice-orange)] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-[var(--spice-black)] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">How We Work</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Our streamlined process ensures a smooth experience from first contact to final delivery
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-bold text-[var(--spice-orange)] opacity-20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss your project and create a custom package that fits your needs and budget
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors"
            >
              Request a Quote <ArrowRight size={20} />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-gray-300 rounded hover:border-[var(--spice-orange)] transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
