import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { User, Phone, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function Checkout() {
  const { cart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to payment page with order details
    navigate('/payment', { state: { orderData: formData } });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1
          className="text-4xl md:text-5xl mb-8 text-gray-900"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Finaliser ma <span className="text-[#F5A623]">Commande</span>
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <motion.form
              onSubmit={handleSubmit}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl mb-6 text-gray-900">Informations de livraison</h2>

              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    <User className="w-5 h-5 inline mr-2" />
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                    placeholder="Votre nom complet"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    <Phone className="w-5 h-5 inline mr-2" />
                    Numéro de téléphone *
                  </label>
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

                {/* Address */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    <MapPin className="w-5 h-5 inline mr-2" />
                    Adresse de livraison *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                    placeholder="Adresse complète à Dakar"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    <MessageSquare className="w-5 h-5 inline mr-2" />
                    Instructions spéciales (optionnel)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors resize-none"
                    placeholder="Informations supplémentaires pour la livraison..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-8 py-4 bg-gradient-to-r from-[#F5A623] to-[#FFD166] text-white rounded-xl hover:shadow-lg hover:shadow-[#F5A623]/30 transition-all flex items-center justify-center space-x-2"
              >
                <span>Procéder au paiement</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-2 border-gray-200 sticky top-32"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-2xl mb-6 text-gray-900">Votre commande</h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-600">Qté: {item.quantity}</div>
                    </div>
                    <div className="text-sm text-[#F5A623]">
                      {(item.price * item.quantity).toLocaleString()} FCFA
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Sous-total ({totalItems} articles)</span>
                  <span>{totalPrice.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livraison</span>
                  <span className="text-[#2D7A3E]">Gratuite</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xl text-gray-900">Total</span>
                    <div className="text-right">
                      <div className="text-3xl text-[#F5A623]">
                        {totalPrice.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">FCFA</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
