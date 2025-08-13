import { motion } from 'framer-motion';
import { Code, Palette, Zap, Globe, Database, Smartphone } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'React & Next.js', level: 95, icon: Code, color: 'from-blue-500 to-cyan-500' },
    { name: 'TypeScript', level: 90, icon: Code, color: 'from-blue-600 to-purple-600' },
    { name: 'Node.js & Express', level: 88, icon: Database, color: 'from-green-500 to-emerald-500' },
    { name: 'UI/UX Design', level: 85, icon: Palette, color: 'from-pink-500 to-rose-500' },
    { name: 'Cloud & DevOps', level: 82, icon: Globe, color: 'from-orange-500 to-amber-500' },
    { name: 'Mobile Development', level: 78, icon: Smartphone, color: 'from-purple-500 to-violet-500' },
  ];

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
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.h2
            className="font-orbitron text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            ABOUT ME
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="relative">
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl"
                animate={{
                  scale: [1, 1.02, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              
              <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-blue-500/20">
                <motion.h3
                  className="text-2xl font-bold text-white mb-4 font-orbitron"
                  whileHover={{ color: '#06b6d4' }}
                >
                  Passionate Developer
                </motion.h3>
                
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    With over 5 years of experience in full-stack development, I specialize in creating 
                    modern, scalable web applications that push the boundaries of what's possible on the web.
                  </p>
                  
                  <p>
                    My journey began with a fascination for code that could create beautiful, interactive 
                    experiences. Today, I work with cutting-edge technologies to bring innovative ideas to life.
                  </p>
                  
                  <p>
                    I believe in writing clean, maintainable code and staying current with the latest 
                    industry trends and best practices.
                  </p>
                </div>

                <motion.div
                  className="flex items-center space-x-2 mt-6 text-cyan-400"
                  whileHover={{ scale: 1.05 }}
                >
                  <Zap className="w-5 h-5" />
                  <span className="font-semibold">Always learning, always building</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8 font-orbitron text-center lg:text-left">
              Technical Expertise
            </h3>
            
            <div className="grid gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="group"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-blue-500/10 hover:border-blue-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color}`}>
                          <skill.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-semibold text-white">{skill.name}</span>
                      </div>
                      <span className="text-gray-400 font-medium">{skill.level}%</span>
                    </div>
                    
                    <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`absolute left-0 top-0 h-full bg-gradient-to-r ${skill.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: index * 0.2, ease: 'easeOut' }}
                      />
                      
                      <motion.div
                        className={`absolute left-0 top-0 h-full bg-gradient-to-r ${skill.color} rounded-full opacity-50 blur-sm`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: index * 0.2, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Career Timeline */}
        <motion.div variants={itemVariants} className="mt-20">
          <h3 className="text-2xl font-bold text-white mb-12 font-orbitron text-center">
            Career Journey
          </h3>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />
            
            <div className="space-y-12">
              {[
                {
                  year: '2024',
                  title: 'Senior Full Stack Developer',
                  company: 'Tech Innovations Inc.',
                  description: 'Leading development of next-generation web applications using React, TypeScript, and Node.js.',
                },
                {
                  year: '2022',
                  title: 'Full Stack Developer',
                  company: 'Digital Solutions Co.',
                  description: 'Developed scalable web applications and microservices, improving system performance by 40%.',
                },
                {
                  year: '2020',
                  title: 'Frontend Developer',
                  company: 'Creative Agency',
                  description: 'Created responsive, accessible web experiences for diverse clients across various industries.',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex items-center space-x-8"
                  whileHover={{ x: 4 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold font-orbitron relative z-10">
                    {item.year}
                  </div>
                  
                  <div className="flex-1 bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-blue-500/10">
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-cyan-400 font-semibold mb-2">{item.company}</p>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;