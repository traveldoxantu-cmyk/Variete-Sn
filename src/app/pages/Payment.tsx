import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { CreditCard, Smartphone, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function Payment() {
  const { totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const orderData = location.state?.orderData;
  const [paymentMethod, setPaymentMethod] = useState<'mobile' | 'card'>('mobile');
  const [paymentDetails, setPaymentDetails] = useState({
    mobileNumber: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      
      // Redirect to home after 3 seconds
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20 pb-32 flex items-center justify-center">
        <motion.div
          className="max-w-md w-full mx-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-[#2D7A3E] text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#2D7A3E] to-[#4CAF50] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl mb-4 text-gray-900">Paiement réussi !</h2>
            <p className="text-gray-600 mb-6">
              Votre commande a été confirmée. Nous vous contacterons bientôt pour la livraison.
            </p>
            <div className="text-2xl text-[#F5A623] mb-2">
              {totalPrice.toLocaleString()} FCFA
            </div>
            <p className="text-sm text-gray-500">
              Redirection vers l'accueil...
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pt-20 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-[#F5A623] mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour</span>
          </button>

          <h1 className="text-4xl md:text-5xl mb-8 text-gray-900">
            <span className="text-[#F5A623]">Paiement</span> sécurisé
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl mb-6 text-gray-900">Méthode de paiement</h2>

              {/* Payment Method Selection */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('mobile')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    paymentMethod === 'mobile'
                      ? 'border-[#F5A623] bg-[#F5A623]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Smartphone className="w-8 h-8 mx-auto mb-2 text-[#F5A623]" />
                  <div className="text-sm">Mobile Money</div>
                  <div className="text-xs text-gray-500 mt-1">Orange / Wave / Free</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-[#F5A623] bg-[#F5A623]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-[#F5A623]" />
                  <div className="text-sm">Carte bancaire</div>
                  <div className="text-xs text-gray-500 mt-1">Visa / Mastercard</div>
                </button>
              </div>

              {/* Payment Form */}
              <form onSubmit={handlePayment}>
                {paymentMethod === 'mobile' ? (
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Numéro de téléphone Mobile Money *
                    </label>
                    <input
                      type="tel"
                      value={paymentDetails.mobileNumber}
                      onChange={(e) =>
                        setPaymentDetails((prev) => ({
                          ...prev,
                          mobileNumber: e.target.value,
                        }))
                      }
                      required
                      className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                      placeholder="77 123 45 67"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Vous recevrez une notification sur votre téléphone pour confirmer le paiement.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Numéro de carte *
                      </label>
                      <input
                        type="text"
                        value={paymentDetails.cardNumber}
                        onChange={(e) =>
                          setPaymentDetails((prev) => ({
                            ...prev,
                            cardNumber: e.target.value,
                          }))
                        }
                        required
                        maxLength={19}
                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 mb-2">
                          Date d'expiration *
                        </label>
                        <input
                          type="text"
                          value={paymentDetails.cardExpiry}
                          onChange={(e) =>
                            setPaymentDetails((prev) => ({
                              ...prev,
                              cardExpiry: e.target.value,
                            }))
                          }
                          required
                          maxLength={5}
                          className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                          placeholder="MM/YY"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2">CVV *</label>
                        <input
                          type="text"
                          value={paymentDetails.cardCvv}
                          onChange={(e) =>
                            setPaymentDetails((prev) => ({
                              ...prev,
                              cardCvv: e.target.value,
                            }))
                          }
                          required
                          maxLength={3}
                          className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-[#F5A623] focus:outline-none transition-colors"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full mt-8 py-4 bg-gradient-to-r from-[#F5A623] to-[#FFD166] text-white rounded-xl hover:shadow-lg hover:shadow-[#F5A623]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Traitement en cours...</span>
                    </span>
                  ) : (
                    `Payer ${totalPrice.toLocaleString()} FCFA`
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  🔒 Paiement 100% sécurisé - Vos données sont protégées
                </p>
              </form>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-2 border-gray-200 sticky top-32"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-xl mb-4 text-gray-900">Récapitulatif</h3>

              {orderData && (
                <div className="space-y-3 mb-6 p-4 bg-gray-50 rounded-xl">
                  <div className="text-sm">
                    <div className="text-gray-600">Nom</div>
                    <div className="text-gray-900">{orderData.name}</div>
                  </div>
                  <div className="text-sm">
                    <div className="text-gray-600">Téléphone</div>
                    <div className="text-gray-900">{orderData.phone}</div>
                  </div>
                  <div className="text-sm">
                    <div className="text-gray-600">Adresse</div>
                    <div className="text-gray-900">{orderData.address}</div>
                  </div>
                </div>
              )}

              <div className="border-t-2 border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-xl text-gray-900">Total à payer</span>
                  <div className="text-right">
                    <div className="text-3xl text-[#F5A623]">
                      {totalPrice.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">FCFA</div>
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
