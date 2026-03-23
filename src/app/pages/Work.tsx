import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { Filter, Grid, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type ViewMode = 'grid' | 'story';

export function Work() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
  const [selectedMood, setSelectedMood] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  const categories = [
    { value: 'all', label: 'All Work' },
    { value: 'wedding', label: 'Weddings' },
    { value: 'portrait', label: 'Portraits' },
    { value: 'cultural', label: 'Cultural' },
    { value: 'landscape', label: 'Landscape' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'family', label: 'Family' },
    { value: 'event', label: 'Events' },
  ];

  const moods = [
    { value: 'all', label: 'All Moods' },
    { value: 'warm', label: 'Warm' },
    { value: 'dramatic', label: 'Dramatic' },
    { value: 'soft', label: 'Soft' },
    { value: 'candid', label: 'Candid' },
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'meru', label: 'Meru' },
    { value: 'mitunguu', label: 'Mitunguu' },
    { value: 'mount kenya', label: 'Mount Kenya' },
  ];

  const filteredProjects = projects.filter((project) => {
    const categoryMatch = selectedCategory === 'all' || project.category === selectedCategory;
    const moodMatch = selectedMood === 'all' || project.mood === selectedMood;
    const locationMatch =
      selectedLocation === 'all' ||
      project.location.toLowerCase().includes(selectedLocation.toLowerCase());

    return categoryMatch && moodMatch && locationMatch;
  });

  const getImageForProject = (project: typeof projects[0]) => {
    const imageMap: Record<string, string> = {
      wedding: 'https://images.unsplash.com/photo-1730190264542-80065479115f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwQWZyaWNhbiUyMG91dGRvb3IlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MDY3NzIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      cultural: 'https://images.unsplash.com/photo-1769877819885-ba5c85cd00ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY3VsdHVyYWwlMjBjZXJlbW9ueSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      portrait: 'https://images.unsplash.com/photo-1598122666068-59b41e0a3193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBwb3J0cmFpdCUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      landscape: 'https://images.unsplash.com/photo-1604994227683-e7ea73825377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNb3VudCUyMEtlbnlhJTIwbGFuZHNjYXBlJTIwbW91bnRhaW5zfGVufDF8fHx8MTc3NDA2NzcyMXww&ixlib=rb-4.1.0&q=80&w=1080',
      corporate: 'https://images.unsplash.com/photo-1739300293504-234817eead52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY29ycG9yYXRlJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MDY3NzI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      family: 'https://images.unsplash.com/photo-1577897113176-6888367369bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFtaWx5JTIwcG9ydHJhaXQlMjBoYXBweXxlbnwxfHx8fDE3NzQwNjc3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      event: 'https://images.unsplash.com/photo-1598622443054-499119043e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQwMTg5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    };
    return imageMap[project.category] || imageMap.portrait;
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 bg-[var(--spice-gray)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl mb-4">Our Work</h1>
            <p className="text-xl text-gray-600 max-w-2xl">
              Explore our portfolio of meaningful visual stories from across Meru and beyond
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and View Toggle */}
      <section className="sticky top-20 z-40 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${
                  viewMode === 'grid'
                    ? 'bg-white shadow-sm text-[var(--spice-orange)]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Grid size={18} />
                Grid
              </button>
              <button
                onClick={() => setViewMode('story')}
                className={`px-4 py-2 rounded-md transition-colors flex items-center gap-2 ${
                  viewMode === 'story'
                    ? 'bg-white shadow-sm text-[var(--spice-orange)]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Layers size={18} />
                Story
              </button>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-[var(--spice-orange)] transition-colors"
            >
              <Filter size={18} />
              Filters
              {(selectedCategory !== 'all' || selectedMood !== 'all' || selectedLocation !== 'all') && (
                <span className="w-2 h-2 bg-[var(--spice-orange)] rounded-full" />
              )}
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {/* Category Filter */}
              <div>
                <label className="block text-sm mb-2 text-gray-700">Story Type</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mood Filter */}
              <div>
                <label className="block text-sm mb-2 text-gray-700">Mood</label>
                <select
                  value={selectedMood}
                  onChange={(e) => setSelectedMood(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                >
                  {moods.map((mood) => (
                    <option key={mood.value} value={mood.value}>
                      {mood.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm mb-2 text-gray-700">Place</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--spice-orange)]"
                >
                  {locations.map((loc) => (
                    <option key={loc.value} value={loc.value}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Projects Grid/Story View */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No projects found matching your filters</p>
          </div>
        ) : viewMode === 'grid' ? (
          <Masonry columnsCount={3} gutter="1.5rem">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link to={`/story/${project.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-lg mb-3">
                    <ImageWithFallback
                      src={getImageForProject(project)}
                      alt={project.title}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <div className="text-white">
                        <h3 className="text-lg mb-1">{project.title}</h3>
                        <p className="text-sm text-gray-200">{project.location}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </Masonry>
        ) : (
          <div className="space-y-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/story/${project.slug}`}
                  className="group flex flex-col md:flex-row gap-6 bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="md:w-1/2 relative overflow-hidden">
                    <ImageWithFallback
                      src={getImageForProject(project)}
                      alt={project.title}
                      className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="md:w-1/2 p-6 flex flex-col justify-center">
                    <div className="text-sm text-[var(--spice-orange)] mb-2 uppercase tracking-wide">
                      {project.category}
                    </div>
                    <h3 className="text-3xl mb-3 group-hover:text-[var(--spice-orange)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{project.location}</span>
                      <span>•</span>
                      <span className="capitalize">{project.mood}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
