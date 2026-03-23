import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Instagram, Facebook, Send, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  date: string;
  location: string;
  budget: string;
  message: string;
}

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', data);
    toast.success('Thank you! We\'ll get back to you within 24-48 hours.');
    reset();
    setIsSubmitting(false);
  };

  const projectTypes = [
    'Wedding',
    'Ruracio (Dowry Ceremony)',
    'Portrait Session',
    'Family Photography',
    'Corporate Event',
    'Birthday Celebration',
    'Church Event',
    'Commercial/Product',
    'Other'
  ];

  const budgetRanges = [
    'Under KSh 20,000',
    'KSh 20,000 - 50,000',
    'KSh 50,000 - 100,000',
    'KSh 100,000 - 200,000',
    'Over KSh 200,000',
    'Flexible/Negotiable'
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
            <h1 className="text-5xl md:text-6xl mb-6">Let's Tell Your Story</h1>
            <p className="text-xl text-gray-600">
              Share your vision with us and let's create something beautiful together
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-8"
          >
            <div>
              <h2 className="text-3xl mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                We'd love to hear about your project. Reach out using any of the methods below:
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-[var(--spice-orange)] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="mb-1">Location</h3>
                  <p className="text-gray-600">Mitunguu, Meru County, Kenya</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={24} className="text-[var(--spice-orange)] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="mb-1">Phone</h3>
                  <a
                    href="tel:+254700000000"
                    className="text-gray-600 hover:text-[var(--spice-orange)] transition-colors"
                  >
                    +254 700 000 000
                  </a>
                  <p className="text-sm text-gray-500 mt-1">WhatsApp available</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={24} className="text-[var(--spice-orange)] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="mb-1">Email</h3>
                  <a
                    href="mailto:info@spicemedia.co.ke"
                    className="text-gray-600 hover:text-[var(--spice-orange)] transition-colors"
                  >
                    info@spicemedia.co.ke
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={24} className="text-[var(--spice-orange)] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="mb-1">Response Time</h3>
                  <p className="text-gray-600">Within 24-48 hours</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/spicemedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[var(--spice-gray)] rounded-full hover:bg-[var(--spice-orange)] hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="https://facebook.com/spicemedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[var(--spice-gray)] rounded-full hover:bg-[var(--spice-orange)] hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h2 className="text-3xl mb-6">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you as soon as possible
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block mb-2 text-gray-700">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block mb-2 text-gray-700">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Phone & Project Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block mb-2 text-gray-700">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone', { required: 'Phone number is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                      placeholder="+254 700 000 000"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block mb-2 text-gray-700">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      {...register('projectType', { required: 'Please select a project type' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                    >
                      <option value="">Select a type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="text-red-500 text-sm mt-1">{errors.projectType.message}</p>
                    )}
                  </div>
                </div>

                {/* Date & Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="date" className="block mb-2 text-gray-700">
                      Event Date (if applicable)
                    </label>
                    <input
                      id="date"
                      type="date"
                      {...register('date')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className="block mb-2 text-gray-700">
                      Event Location
                    </label>
                    <input
                      id="location"
                      type="text"
                      {...register('location')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                      placeholder="Meru, Kenya"
                    />
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label htmlFor="budget" className="block mb-2 text-gray-700">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    {...register('budget')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                  >
                    <option value="">Select a range</option>
                    {budgetRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block mb-2 text-gray-700">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="message"
                    {...register('message', { required: 'Please tell us about your project' })}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)] resize-none"
                    placeholder="Share your vision, special requirements, or any questions you have..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-[var(--spice-orange)] text-white rounded-lg hover:bg-[var(--spice-orange-dark)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-12 px-4 bg-[var(--spice-gray)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl mb-4">Prefer WhatsApp?</h2>
          <p className="text-lg text-gray-600 mb-6">
            Send us a quick message on WhatsApp for faster response
          </p>
          <a
            href="https://wa.me/254700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Phone size={20} />
            Chat on WhatsApp
          </a>
        </motion.div>
      </section>
    </div>
  );
}
