import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-[#F5A623]/10 via-transparent to-[#2D7A3E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-5xl md:text-6xl mb-4 text-gray-900"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Contactez <span className="text-[#F5A623]">Nous</span>
          </motion.h1>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Notre équipe est à votre écoute pour répondre à toutes vos questions
          </motion.p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Phone */}
            <motion.div
              className="bg-gradient-to-br from-[#F5A623]/10 to-white rounded-2xl p-8 border-2 border-gray-200 hover:border-[#F5A623] transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#F5A623] to-[#FFD166] rounded-xl flex items-center justify-center mb-4">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Téléphone</h3>
              <div className="space-y-2 text-gray-600">
                <p>77 381 35 77</p>
                <p>78 528 16 84</p>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              className="bg-gradient-to-br from-[#2D7A3E]/10 to-white rounded-2xl p-8 border-2 border-gray-200 hover:border-[#2D7A3E] transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#2D7A3E] to-[#4CAF50] rounded-xl flex items-center justify-center mb-4">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Email</h3>
              <p className="text-gray-600">contact@varietesn.com</p>
            </motion.div>

            {/* Location */}
            <motion.div
              className="bg-gradient-to-br from-[#FFD166]/10 to-white rounded-2xl p-8 border-2 border-gray-200 hover:border-[#FFD166] transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#FFD166] to-[#F5A623] rounded-xl flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900">Adresse</h3>
              <p className="text-gray-600">Dakar, Sénégal</p>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl mb-6 text-gray-900">
                Envoyez-nous un <span className="text-[#F5A623]">Message</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Que ce soit pour une commande en gros, une question sur nos produits ou simplement pour en savoir plus sur Variété SN, n'hésitez pas à nous contacter. Nous répondons généralement dans les 24 heures.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#2D7A3E]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#2D7A3E]" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-1 text-gray-900">Horaires d'ouverture</h3>
                    <p className="text-gray-600">Lundi - Samedi: 8h - 18h</p>
                    <p className="text-gray-600">Dimanche: 8h - 13h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#F5A623]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <div>
                    <h3 className="text-lg mb-1 text-gray-900">Support client</h3>
                    <p className="text-gray-600">
                      Notre équipe est disponible pour vous aider avec vos commandes et répondre à vos questions.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-gray-200"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {isSubmitted && (
                <div className="mb-6 p-4 bg-[#2D7A3E]/10 border-2 border-[#2D7A3E] rounded-xl text-[#2D7A3E] flex items-center space-x-2">
                  <Send className="w-5 h-5" />
                  <span>Message envoyé avec succès !</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Nom complet *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Téléphone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                      placeholder="77 123 45 67"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Sujet *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="commande">Commande</option>
                    <option value="information">Demande d'information</option>
                    <option value="reclamation">Réclamation</option>
                    <option value="partenariat">Partenariat</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors resize-none"
                    placeholder="Votre message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-[#F5A623] to-[#FFD166] text-white rounded-xl hover:shadow-lg hover:shadow-[#F5A623]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border-2 border-gray-200 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-full h-96 bg-gradient-to-br from-[#F5A623]/20 to-[#2D7A3E]/20 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-[#F5A623] mx-auto mb-4" />
                <p className="text-xl text-gray-700">Dakar, Sénégal</p>
                <p className="text-gray-600">Carte interactive disponible prochainement</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
