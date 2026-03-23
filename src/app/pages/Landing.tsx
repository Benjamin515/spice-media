import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Camera, Heart, Users, Award } from 'lucide-react';
import { getFeaturedProjects } from '../data/projects';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Landing() {
  const featuredProjects = getFeaturedProjects();

  const categories = [
    {
      title: 'Weddings',
      description: 'Capturing the magic of your special day',
      image: 'https://images.unsplash.com/photo-1730190264542-80065479115f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwQWZyaWNhbiUyMG91dGRvb3IlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MDY3NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      link: '/work?category=wedding'
    },
    {
      title: 'Portraits',
      description: 'Revealing the soul through imagery',
      image: 'https://images.unsplash.com/photo-1598122666068-59b41e0a3193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwb3J0cmFpdCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      link: '/work?category=portrait'
    },
    {
      title: 'Cultural',
      description: 'Preserving heritage and tradition',
      image: 'https://images.unsplash.com/photo-1769877819885-ba5c85cd00ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY3VsdHVyYWwlMjBjZXJlbW9ueSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      link: '/work?category=cultural'
    },
    {
      title: 'Nature',
      description: 'The beauty of Meru landscapes',
      image: 'https://images.unsplash.com/photo-1604994227683-e7ea73825377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNb3VudCUyMEtlbnlhJTIwbGFuZHNjYXBlJTIwbW91bnRhaW5zfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      link: '/work?category=landscape'
    }
  ];

  const stats = [
    { icon: Camera, value: '500+', label: 'Projects Completed' },
    { icon: Heart, value: '1000+', label: 'Happy Clients' },
    { icon: Users, value: '5+', label: 'Years Experience' },
    { icon: Award, value: '100%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1730190264542-80065479115f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwQWZyaWNhbiUyMG91dGRvb3IlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MDY3NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
            Visual stories shaped by light, place, and human connection
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Spice Media — Photography & Videography Studio based in Meru, Kenya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/work"
              className="px-8 py-4 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors inline-flex items-center justify-center gap-2"
            >
              View Stories <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 rounded hover:bg-white/20 transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Featured Work Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Featured Work</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A curated selection of our most meaningful projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/story/${project.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/5]">
                  <ImageWithFallback
                    src={
                      project.category === 'wedding'
                        ? 'https://images.unsplash.com/photo-1730190264542-80065479115f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwQWZyaWNhbiUyMG91dGRvb3IlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MDY3NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080'
                        : project.category === 'cultural'
                        ? 'https://images.unsplash.com/photo-1769877819885-ba5c85cd00ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY3VsdHVyYWwlMjBjZXJlbW9ueSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMnww&ixlib=rb-4.1.0&q=80&w=1080'
                        : 'https://images.unsplash.com/photo-1598122666068-59b41e0a3193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwb3J0cmFpdCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080'
                    }
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-2xl mb-2 group-hover:text-[var(--spice-orange)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600">{project.shortDescription}</p>
                <div className="mt-2 text-sm text-gray-500">{project.location}</div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-[var(--spice-orange)] hover:text-[var(--spice-orange-dark)] transition-colors"
          >
            View All Work <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Categories Navigation */}
      <section className="py-20 px-4 bg-[var(--spice-gray)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">Explore by Category</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={category.link} className="group block">
                  <div className="relative overflow-hidden rounded-lg aspect-square">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                      <h3 className="text-2xl text-white mb-2">{category.title}</h3>
                      <p className="text-gray-200 text-sm">{category.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-[var(--spice-black)] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon size={48} className="mx-auto mb-4 text-[var(--spice-orange)]" />
                <div className="text-4xl md:text-5xl mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Ready to Tell Your Story?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's create something meaningful together. Whether it's a wedding, portrait session, or
            cultural event, we're here to capture your moments with care and artistry.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors"
          >
            Start a Conversation <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
