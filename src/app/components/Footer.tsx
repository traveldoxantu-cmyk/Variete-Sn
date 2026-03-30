import React from 'react';
import { Link } from 'react-router';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#1B5E20] via-[#2D7A3E] to-[#1B5E20] text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#FFD166] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F5A623] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl mb-4 font-bold bg-gradient-to-r from-white to-[#FFD166] bg-clip-text text-transparent">
              Variété SN
            </h3>
            <p className="text-green-100 leading-relaxed">
              Leader de l'aviculture au Sénégal. Production et distribution de produits avicoles de qualité supérieure.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl mb-4 font-semibold">Liens rapides</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/about', label: 'À propos' },
                { to: '/products', label: 'Produits' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-green-100 hover:text-[#FFD166] transition-colors inline-flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#FFD166] rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl mb-4 font-semibold">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-green-100 group">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-[#FFD166]/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>77 381 35 77</span>
              </li>
              <li className="flex items-center space-x-3 text-green-100 group">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-[#FFD166]/20 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>78 528 16 84</span>
              </li>
              <li className="flex items-center space-x-3 text-green-100 group">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-[#FFD166]/20 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span>contact@varietesn.com</span>
              </li>
              <li className="flex items-start space-x-3 text-green-100 group">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#FFD166]/20 transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Dakar, Sénégal</span>
              </li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl mb-4 font-semibold">Suivez-nous</h3>
            <div className="flex space-x-3">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Twitter, href: '#', label: 'Twitter' },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/10 hover:bg-gradient-to-br hover:from-[#F5A623] hover:to-[#FFD166] rounded-xl flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
              <p className="text-sm text-green-100 mb-2">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-green-200 focus:outline-none focus:border-[#FFD166] transition-colors text-sm"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-[#F5A623] to-[#FFD166] rounded-lg hover:shadow-lg transition-all text-sm font-medium">
                  OK
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              className="text-green-100 text-sm flex items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              © 2026 Variété SN. Tous droits réservés.
            </motion.p>
            <motion.p
              className="text-green-100 text-sm flex items-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Fait avec <Heart className="w-4 h-4 text-[#FFD166] fill-current" /> au Sénégal
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}
