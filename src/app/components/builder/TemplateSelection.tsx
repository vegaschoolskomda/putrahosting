import { Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { TEMPLATES } from './templateData';

interface TemplateSelectionProps {
  selectedTemplate?: {
    id: string;
    name: string;
    price: number;
  };
  onSelect: (template: { id: string; name: string; price: number }) => void;
}

export function TemplateSelection({ selectedTemplate, onSelect }: TemplateSelectionProps) {
  const sortedTemplates = [...TEMPLATES].sort((a, b) => a.price - b.price);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Template</h2>
        <p className="text-gray-600">Select a professionally designed template that fits your needs</p>
      </div>

      {/* Selected Template Display */}
      {selectedTemplate && (
        <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-500 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Check className="text-blue-600" size={24} />
            <div>
              <p className="font-semibold text-blue-900">Selected Template</p>
              <p className="text-blue-700">{selectedTemplate.name}</p>
            </div>
          </div>
          <p className="text-blue-900 font-bold text-xl">{formatPrice(selectedTemplate.price)}</p>
        </div>
      )}

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(template)}
            className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all hover:shadow-xl ${
              selectedTemplate?.id === template.id
                ? 'border-blue-600 ring-4 ring-blue-200'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            {/* Template Image */}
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
              {selectedTemplate?.id === template.id && (
                <div className="absolute inset-0 bg-blue-600 bg-opacity-20 flex items-center justify-center">
                  <div className="bg-blue-600 text-white rounded-full p-3">
                    <Check size={24} />
                  </div>
                </div>
              )}
            </div>

            {/* Template Info */}
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{template.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{template.description}</p>

              {/* Features */}
              <div className="space-y-2 mb-4">
                {template.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                    <Check size={16} className="text-green-600" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price */}
              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">{formatPrice(template.price)}</span>
                <button
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedTemplate?.id === template.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {selectedTemplate?.id === template.id ? 'Selected' : 'Select'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
