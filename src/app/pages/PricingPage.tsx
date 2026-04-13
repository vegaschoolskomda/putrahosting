import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TEMPLATES } from '../components/builder/templateData';

export function PricingPage() {
  const sortedTemplates = [...TEMPLATES].sort((a, b) => a.price - b.price);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <>
      <Header />

      <main className="bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-28 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Daftar Harga Template Website
              </h1>
              <p className="text-gray-600 text-lg">
                Pilih paket sesuai budget, lalu lanjutkan proses build website.
              </p>
            </div>

            <div className="mb-8 flex justify-center">
              <Link
                to="/website-builder"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-lg"
              >
                Lanjut ke Build Website
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedTemplates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-xl overflow-hidden border-2 border-gray-200 bg-white transition-all hover:shadow-xl hover:border-blue-300"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img
                      src={template.image}
                      alt={template.name}
                      className="w-full h-full object-cover"
                    />
                    {template.popular && (
                      <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <Sparkles size={12} />
                        Popular
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{template.name}</h2>
                    <p className="text-gray-600 text-sm mb-4">{template.description}</p>

                    <div className="space-y-2 mb-4">
                      {template.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                          <Check size={16} className="text-green-600" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                      <span className="text-2xl font-bold text-blue-600">{formatPrice(template.price)}</span>
                      <Link
                        to="/website-builder"
                        className="px-4 py-2 rounded-lg font-medium bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
                      >
                        Pilih
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
