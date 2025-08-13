import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Heart, Download, Share2 } from 'lucide-react';
import { useState } from 'react';

const Pictures = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [likedImages, setLikedImages] = useState<Set<number>>(new Set());

  const images = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Mountain Landscape',
      category: 'Nature',
      description: 'Breathtaking mountain vista captured during golden hour',
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Urban Architecture',
      category: 'Architecture',
      description: 'Modern city skyline with geometric patterns',
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Ocean Waves',
      category: 'Nature',
      description: 'Powerful waves crashing against rocky coastline',
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Forest Path',
      category: 'Nature',
      description: 'Mysterious forest trail leading into the unknown',
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'City Lights',
      category: 'Urban',
      description: 'Vibrant city nightlife and neon reflections',
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/1181345/pexels-photo-1181345.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Desert Sunset',
      category: 'Nature',
      description: 'Golden desert landscape at sunset',
    },
    {
      id: 7,
      src: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Abstract Art',
      category: 'Art',
      description: 'Creative abstract composition with vibrant colors',
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Minimalist Design',
      category: 'Design',
      description: 'Clean, minimalist architectural elements',
    },
    {
      id: 9,
      src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Street Photography',
      category: 'Street',
      description: 'Candid moments captured in urban environment',
    },
  ];

  const categories = ['All', 'Nature', 'Architecture', 'Urban', 'Art', 'Design', 'Street'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  const toggleLike = (imageId: number) => {
    setLikedImages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(imageId)) {
        newSet.delete(imageId);
      } else {
        newSet.add(imageId);
      }
      return newSet;
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="min-h-screen py-20 px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.h2
            className="font-orbitron text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            GALLERY
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A curated collection of moments, designs, and creative expressions captured through my lens
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-slate-800/50 text-gray-300 hover:bg-slate-700/50 hover:text-white border border-blue-500/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Images Grid */}
        <motion.div
          variants={containerVariants}
          className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                layout
                className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-blue-500/10 hover:border-blue-500/30 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -8 }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.button
                      onClick={() => toggleLike(image.id)}
                      className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                        likedImages.has(image.id)
                          ? 'bg-red-500/80 text-white'
                          : 'bg-slate-800/80 text-gray-300 hover:text-red-400'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart size={16} fill={likedImages.has(image.id) ? 'currentColor' : 'none'} />
                    </motion.button>
                    
                    <motion.button
                      onClick={() => setSelectedImage(image.id)}
                      className="p-2 bg-blue-500/80 text-white rounded-full hover:bg-blue-500 transition-colors backdrop-blur-sm"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ZoomIn size={16} />
                    </motion.button>
                  </div>

                  {/* Image Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h4 className="text-white font-bold mb-1">{image.title}</h4>
                    <p className="text-gray-300 text-sm mb-2">{image.description}</p>
                    <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs font-medium">
                      {image.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-[90vh] bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-blue-500/20 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const image = images.find(img => img.id === selectedImage);
                  if (!image) return null;
                  
                  return (
                    <>
                      <img
                        src={image.src}
                        alt={image.title}
                        className="w-full h-auto max-h-[70vh] object-contain"
                      />
                      
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-2">{image.title}</h3>
                            <p className="text-gray-300">{image.description}</p>
                          </div>
                          
                          <div className="flex space-x-2">
                            <motion.button
                              onClick={() => toggleLike(image.id)}
                              className={`p-3 rounded-full transition-all duration-300 ${
                                likedImages.has(image.id)
                                  ? 'bg-red-500 text-white'
                                  : 'bg-slate-700 text-gray-300 hover:text-red-400'
                              }`}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Heart size={20} fill={likedImages.has(image.id) ? 'currentColor' : 'none'} />
                            </motion.button>
                            
                            <motion.button
                              className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Download size={20} />
                            </motion.button>
                            
                            <motion.button
                              className="p-3 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Share2 size={20} />
                            </motion.button>
                          </div>
                        </div>
                        
                        <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">
                          {image.category}
                        </span>
                      </div>
                      
                      <motion.button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-4 right-4 p-2 bg-slate-800/80 text-white rounded-full hover:bg-slate-700 transition-colors backdrop-blur-sm"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <X size={20} />
                      </motion.button>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Pictures;