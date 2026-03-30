import React from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Sparkles, Leaf, Award, TrendingUp, ShoppingBag, CheckCircle2, Zap, Shield } from 'lucide-react';

export function Home() {
  const features = [
    {
      icon: Leaf,
      title: 'Nature & Fraîcheur',
      description: 'Élevage sain et naturel pour des produits de qualité.',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      icon: Award,
      title: 'Qualité Premium',
      description: 'Normes strictes et contrôle qualité à chaque étape.',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      icon: TrendingUp,
      title: 'Production Locale',
      description: 'Engagement pour le développement du Sénégal.',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Shield,
      title: 'Hygiène Garantie',
      description: 'Installations modernes et normes sanitaires rigoureuses.',
      gradient: 'from-purple-500 to-pink-600',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/5 via-white to-[#2D7A3E]/5" />
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-[#FFD166]/30 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-[#2D7A3E]/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.07]"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1682522125968-4154fbfd837e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwb3VsdHJ5JTIwZmFybSUyMHNlbmVnYWx8ZW58MXx8fHwxNzc0ODI2NTEyfDA&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#F5A623]/10 to-[#FFD166]/10 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-[#F5A623]/20">
              <Sparkles className="w-5 h-5 text-[#F5A623]" />
              <span className="text-sm font-medium text-gray-700">Excellence en aviculture depuis 2010</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block text-gray-900 mb-2">Variété</span>
            <span className="block bg-gradient-to-r from-[#F5A623] via-[#FFD166] to-[#2D7A3E] bg-clip-text text-transparent">
              Sénégal
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Leader de l'aviculture au Sénégal
            <br />
            <span className="text-[#2D7A3E] font-medium">Production locale</span> et <span className="text-[#F5A623] font-medium">qualité premium</span>
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-[#F5A623] to-[#FFD166] text-white rounded-2xl overflow-hidden shadow-lg shadow-[#F5A623]/25 hover:shadow-2xl hover:shadow-[#F5A623]/40 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2 font-semibold">
                  <ShoppingBag className="w-5 h-5" />
                  <span>Commander maintenant</span>
                  <Zap className="w-5 h-5" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#D98C1A] to-[#F5A623]"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </Link>

            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-gray-200 hover:border-[#2D7A3E] hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
              >
                Découvrir notre histoire
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {[
              { value: '15+', label: "Années d'expérience" },
              { value: '50K+', label: 'Clients satisfaits' },
              { value: '100%', label: 'Production locale' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#F5A623] to-[#2D7A3E] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gray-300 rounded-full p-1">
            <motion.div
              className="w-1.5 h-1.5 bg-[#F5A623] rounded-full mx-auto"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5A623]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl mb-6">
              Nos <span className="bg-gradient-to-r from-[#F5A623] to-[#2D7A3E] bg-clip-text text-transparent">Valeurs</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Un engagement constant pour la qualité et l'excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="h-full bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:shadow-black/10 relative overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl mb-3 text-gray-900 group-hover:text-[#F5A623] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2D7A3E]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl mb-6">
              Nos <span className="bg-gradient-to-r from-[#2D7A3E] to-[#4CAF50] bg-clip-text text-transparent">Produits</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des produits frais et de qualité, directement de nos fermes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div
              className="relative h-96 rounded-3xl overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1664339307400-9c22e5f44496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGVnZ3MlMjBiYXNrZXQlMjBmYXJtfGVufDF8fHx8MTc3NDgyNjUxMXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Œufs frais"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F5A623]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-8 left-8 right-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-4xl mb-3 text-white font-bold">Œufs Frais</h3>
                  <p className="text-white/90 text-lg">Qualité premium, fraîcheur garantie</p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="relative h-96 rounded-3xl overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1715034076526-79a3241d046d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlJTIwcmFuZ2UlMjBjaGlja2VucyUyMHBvdWx0cnl8ZW58MXx8fHwxNzc0ODI2NTEyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Poulets"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D7A3E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-8 left-8 right-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-4xl mb-3 text-white font-bold">Poulets Fermiers</h3>
                  <p className="text-white/90 text-lg">Élevage en plein air, saveur authentique</p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <div className="text-center">
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#2D7A3E] to-[#4CAF50] text-white rounded-2xl shadow-lg shadow-[#2D7A3E]/25 hover:shadow-2xl hover:shadow-[#2D7A3E]/40 transition-all duration-300 font-semibold"
              >
                <span>Voir tous les produits</span>
                <CheckCircle2 className="w-5 h-5" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623] via-[#FFD166] to-[#2D7A3E]" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl mb-6 text-white font-bold">
              Commandez dès aujourd'hui
            </h2>
            <p className="text-xl text-white/95 mb-10 leading-relaxed">
              Livraison rapide et produits frais garantis partout à Dakar
            </p>
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-3 px-10 py-5 bg-white text-[#F5A623] rounded-2xl shadow-2xl hover:shadow-white/50 transition-all duration-300 font-bold text-lg"
              >
                <ShoppingBag className="w-6 h-6" />
                <span>Commencer mes achats</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
