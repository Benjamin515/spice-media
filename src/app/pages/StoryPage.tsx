import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Play, Pause, X } from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function StoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug || '');
  const [storyFlowMode, setStoryFlowMode] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  if (!project) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Story Not Found</h1>
          <Link to="/work" className="text-[var(--spice-orange)] hover:underline">
            Return to Work
          </Link>
        </div>
      </div>
    );
  }

  const getImageForProject = (category: string) => {
    const imageMap: Record<string, string> = {
      wedding: 'https://images.unsplash.com/photo-1730190264542-80065479115f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwQWZyaWNhbiUyMG91dGRvb3IlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MDY3NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      cultural: 'https://images.unsplash.com/photo-1769877819885-ba5c85cd00ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY3VsdHVyYWwlMjBjZXJlbW9ueSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      portrait: 'https://images.unsplash.com/photo-1598122666068-59b41e0a3193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwb3J0cmFpdCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      landscape: 'https://images.unsplash.com/photo-1604994227683-e7ea73825377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNb3VudCUyMEtlbnlhJTIwbGFuZHNjYXBlJTIwbW91bnRhaW5zfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      corporate: 'https://images.unsplash.com/photo-1739300293504-234817eead52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY29ycG9yYXRlJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MDY3NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      family: 'https://images.unsplash.com/photo-1577897113176-6888367369bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFtaWx5JTIwcG9ydHJhaXQlMjBoYXBweXxlbnwxfHx8fDE3NzQwNjc3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      event: 'https://images.unsplash.com/photo-1598622443054-499119043e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQwMTg5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    };
    return imageMap[category] || imageMap.portrait;
  };

  const currentProjectIndex = projects.findIndex((p) => p.slug === slug);
  const previousProject = projects[currentProjectIndex - 1];
  const nextProject = projects[currentProjectIndex + 1];

  const openLightbox = (imageUrl: string) => {
    setLightboxImage(imageUrl);
    setLightboxOpen(true);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-end">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={getImageForProject(project.category)}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 pb-20 text-white"
        >
          <div className="inline-block px-3 py-1 bg-[var(--spice-orange)] rounded text-sm mb-4 uppercase tracking-wide">
            {project.category}
          </div>
          <h1 className="text-5xl md:text-7xl mb-4 max-w-4xl">{project.title}</h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-2">{project.location}</p>
          <p className="text-lg text-gray-300 max-w-2xl">{project.description}</p>
        </motion.div>

        {/* Back Button */}
        <Link
          to="/work"
          className="absolute top-24 left-4 md:left-8 z-20 p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors"
        >
          <ArrowLeft size={24} />
        </Link>

        {/* Story Flow Mode Toggle */}
        <button
          onClick={() => setStoryFlowMode(!storyFlowMode)}
          className="absolute top-24 right-4 md:right-8 z-20 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors flex items-center gap-2"
        >
          {storyFlowMode ? <Pause size={18} /> : <Play size={18} />}
          {storyFlowMode ? 'Stop Flow' : 'Story Flow'}
        </button>
      </section>

      {/* Chapter-Based Narrative */}
      {project.chapters && (
        <section className="py-20 px-4 max-w-5xl mx-auto">
          {project.chapters.map((chapter, index) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <div className="text-sm text-[var(--spice-orange)] mb-2 uppercase tracking-wide">
                Chapter {index + 1}
              </div>
              <h2 className="text-4xl mb-6">{chapter.title}</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">{chapter.content}</p>

              {/* Chapter Images */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapter.images.map((_, imgIndex) => (
                  <motion.div
                    key={imgIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: imgIndex * 0.1 }}
                    className="cursor-pointer"
                    onClick={() => openLightbox(getImageForProject(project.category))}
                  >
                    <ImageWithFallback
                      src={getImageForProject(project.category)}
                      alt={`${chapter.title} - Image ${imgIndex + 1}`}
                      className="w-full h-auto rounded-lg hover:shadow-xl transition-shadow"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </section>
      )}

      {/* Project Images Gallery */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl mb-12 text-center">Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="cursor-pointer group"
              onClick={() => openLightbox(getImageForProject(project.category))}
            >
              <div className="relative overflow-hidden rounded-lg">
                <ImageWithFallback
                  src={getImageForProject(project.category)}
                  alt={image.caption || project.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {image.caption && (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <p className="text-white text-center">{image.caption}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Conversion Section */}
      <section className="py-20 px-4 bg-[var(--spice-gray)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Start a Similar Story</h2>
          <p className="text-xl text-gray-600 mb-8">
            Interested in creating a story like this? Let's discuss how we can capture your unique moments.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--spice-orange)] text-white rounded hover:bg-[var(--spice-orange-dark)] transition-colors"
          >
            Send an Inquiry <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>

      {/* Navigation to Next/Previous Stories */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {previousProject && (
            <Link
              to={`/story/${previousProject.slug}`}
              className="group flex items-center gap-4 p-6 bg-white rounded-lg border border-gray-200 hover:border-[var(--spice-orange)] transition-colors"
            >
              <ArrowLeft size={24} className="text-[var(--spice-orange)]" />
              <div className="flex-1">
                <div className="text-sm text-gray-500 mb-1">Previous Story</div>
                <div className="group-hover:text-[var(--spice-orange)] transition-colors">
                  {previousProject.title}
                </div>
              </div>
            </Link>
          )}
          {nextProject && (
            <Link
              to={`/story/${nextProject.slug}`}
              className="group flex items-center gap-4 p-6 bg-white rounded-lg border border-gray-200 hover:border-[var(--spice-orange)] transition-colors md:ml-auto"
            >
              <div className="flex-1 text-right">
                <div className="text-sm text-gray-500 mb-1">Next Story</div>
                <div className="group-hover:text-[var(--spice-orange)] transition-colors">
                  {nextProject.title}
                </div>
              </div>
              <ArrowRight size={24} className="text-[var(--spice-orange)]" />
            </Link>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 p-2 text-white hover:text-[var(--spice-orange)] transition-colors"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxImage}
              alt="Fullscreen"
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
