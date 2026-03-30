import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Heart, Users, TrendingUp, Shield } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Target,
      title: 'Notre Mission',
      description: 'Fournir des produits avicoles de qualité supérieure tout en soutenant le développement de l\'agriculture locale sénégalaise.',
    },
    {
      icon: Eye,
      title: 'Notre Vision',
      description: 'Devenir le leader incontesté de l\'aviculture en Afrique de l\'Ouest en maintenant les plus hauts standards de qualité.',
    },
    {
      icon: Heart,
      title: 'Nos Engagements',
      description: 'Respecter le bien-être animal, préserver l\'environnement et assurer la traçabilité complète de nos produits.',
    },
  ];

  const stats = [
    { value: '15+', label: 'Années d\'expérience' },
    { value: '50K+', label: 'Clients satisfaits' },
    { value: '10K+', label: 'Poulets produits/mois' },
    { value: '100%', label: 'Production locale' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2D7A3E] to-[#1B5E20]" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1693346627750-ac4e0f25c377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwZmFybSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NDgyNjUxMnww&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        />
        <div className="relative z-10 text-center px-4">
          <motion.h1
            className="text-5xl md:text-6xl mb-4 text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            À propos de Variété SN
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Une histoire de passion, d'excellence et d'engagement pour le Sénégal
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-[#F5A623] to-[#2D7A3E] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
                Notre <span className="text-[#F5A623]">Histoire</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Fondée au Sénégal, Variété SN est née de la passion de promouvoir une aviculture moderne, durable et respectueuse des normes les plus strictes.
                </p>
                <p>
                  Depuis nos débuts, nous nous engageons à fournir aux familles sénégalaises des produits avicoles de la plus haute qualité, issus d'un élevage responsable et d'une production locale.
                </p>
                <p>
                  Notre ferme moderne est équipée des dernières technologies pour garantir le bien-être de nos animaux et la qualité exceptionnelle de nos produits. Nous croyons fermement au développement de l'agriculture locale et à la création d'emplois pour la jeunesse sénégalaise.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative h-96 rounded-3xl overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1693346627750-ac4e0f25c377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwZmFybSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3NDgyNjUxMnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Nos installations"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
              Mission, Vision & <span className="text-[#2D7A3E]">Valeurs</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="h-full bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-gray-200 hover:border-[#F5A623] transition-all hover:shadow-xl">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#F5A623] to-[#FFD166] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-4 text-gray-900">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments Section */}
      <section className="py-20 bg-gradient-to-br from-[#F5A623]/10 via-white to-[#2D7A3E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
              Nos <span className="text-[#F5A623]">Engagements</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Hygiène & Sécurité', description: 'Normes sanitaires strictes et contrôles réguliers' },
              { icon: Users, title: 'Bien-être animal', description: 'Élevage respectueux et environnement sain' },
              { icon: TrendingUp, title: 'Production locale', description: 'Soutien à l\'économie sénégalaise' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-4 p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 hover:border-[#2D7A3E] transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2D7A3E] to-[#4CAF50] rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl mb-2 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#2D7A3E] to-[#1B5E20]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-white">
              Rejoignez-nous dans cette aventure
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Découvrez nos produits et faites confiance à la qualité Variété SN
            </p>
            <a
              href="/products"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-[#2D7A3E] rounded-xl hover:shadow-2xl transition-all"
            >
              <span>Découvrir nos produits</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
