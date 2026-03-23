import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Blog() {
  const posts = [
    {
      id: '1',
      title: 'Capturing Traditional Ruracio Ceremonies: A Cultural Guide',
      excerpt: 'Understanding the significance and proper documentation of traditional dowry ceremonies in Kenyan culture.',
      category: 'Cultural Photography',
      date: '2024-03-15',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1769877819885-ba5c85cd00ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY3VsdHVyYWwlMjBjZXJlbW9ueSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '2',
      title: '10 Tips for Perfect Wedding Day Photography',
      excerpt: 'Essential advice for couples planning their big day and what to expect from your wedding photographer.',
      category: 'Wedding Tips',
      date: '2024-03-10',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1730190264542-80065479115f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwQWZyaWNhbiUyMG91dGRvb3IlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MDY3NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '3',
      title: 'The Beauty of Mount Kenya: Landscape Photography in Meru',
      excerpt: 'Exploring the stunning natural landscapes of Meru County and how to capture them beautifully.',
      category: 'Landscape',
      date: '2024-03-05',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1604994227683-e7ea73825377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNb3VudCUyMEtlbnlhJTIwbGFuZHNjYXBlJTIwbW91bnRhaW5zfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '4',
      title: 'Portrait Photography: Bringing Out Authentic Expression',
      excerpt: 'Techniques and approaches for capturing genuine emotion and personality in portrait sessions.',
      category: 'Portrait Tips',
      date: '2024-02-28',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1598122666068-59b41e0a3193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwb3J0cmFpdCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '5',
      title: 'Why Professional Photography Matters for Your Business',
      excerpt: 'The impact of high-quality visual content on your corporate brand and professional image.',
      category: 'Business',
      date: '2024-02-20',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1739300293504-234817eead52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY29ycG9yYXRlJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MDY3NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '6',
      title: 'Family Photography: Capturing Generations of Love',
      excerpt: 'Creating timeless family portraits that will be cherished for years to come.',
      category: 'Family',
      date: '2024-02-15',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1577897113176-6888367369bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFtaWx5JTIwcG9ydHJhaXQlMjBoYXBweXxlbnwxfHx8fDE3NzQwNjc3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const categories = [
    'All Posts',
    'Wedding Tips',
    'Cultural Photography',
    'Portrait Tips',
    'Business',
    'Landscape',
    'Family'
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
            <h1 className="text-5xl md:text-6xl mb-6">Photography Journal</h1>
            <p className="text-xl text-gray-600">
              Insights, tips, and stories from our photography journey in Meru
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 border-b sticky top-20 bg-white z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 border border-gray-300 rounded-full hover:border-[var(--spice-orange)] hover:text-[var(--spice-orange)] transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[var(--spice-orange)] text-white text-sm rounded">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-xl mb-3 group-hover:text-[var(--spice-orange)] transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                <button className="inline-flex items-center gap-2 text-[var(--spice-orange)] hover:gap-3 transition-all">
                  Read More <ArrowRight size={18} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border border-gray-300 rounded hover:border-[var(--spice-orange)] hover:text-[var(--spice-orange)] transition-colors">
            Load More Articles
          </button>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 px-4 bg-[var(--spice-black)] text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl mb-4">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8">
            Subscribe to our newsletter for photography tips, latest work, and special offers
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--spice-orange)]"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
