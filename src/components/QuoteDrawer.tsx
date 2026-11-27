import {X, Plus, Minus, Trash2, ArrowRight} from 'lucide-react';
import type {FarmProduct} from '../data/farmData';

export interface QuoteItem {
  product: FarmProduct;
  quantity: number;
}

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: QuoteItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToOrderForm: () => void;
}

export function QuoteDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToOrderForm,
}: QuoteDrawerProps) {
  if (!isOpen) return null;

  const estimatedTotal = items.reduce(
    (sum, item) => sum + item.product.priceZar * item.quantity,
    0,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#17201B]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Farm Order & Quote Summary"
    >
      <div className="w-full max-w-md bg-[#F7F7F4] h-full flex flex-col border-l border-[#E2E2DA] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E2E2DA] bg-white">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#17201B]">
              Order &amp; Quote List
            </h2>
            <p className="text-xs text-[#4A554E] mt-0.5">
              Farmgate Clarens or Free State refrigerated dispatch
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#4A554E] hover:text-[#17201B] hover:bg-[#EFEFE9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            aria-label="Close order drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-medium text-[#17201B]">No farm items selected yet</p>
              <p className="text-sm text-[#4A554E] mt-2 max-w-xs mx-auto leading-relaxed">
                Select trays of eggs, pasture-raised poultry, or day-old chicks from the catalogue to prepare an order inquiry.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E2DA]">
              {items.map(({product, quantity}) => (
                <li key={product.id} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#4A554E]">{product.categoryLabel}</p>
                      <h3 className="text-sm font-semibold text-[#17201B] mt-0.5">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#4A554E] mt-0.5">{product.packUnit}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      className="p-1.5 text-[#4A554E] hover:text-[#991B1B] transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-[#1B4332]"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#D4D4CA] rounded-md bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        className="px-2.5 py-1.5 text-[#17201B] hover:bg-[#EFEFE9] transition-colors"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-mono tabular-nums font-medium text-[#17201B]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        className="px-2.5 py-1.5 text-[#17201B] hover:bg-[#EFEFE9] transition-colors"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-mono tabular-nums text-sm font-semibold text-[#17201B]">
                      R {(product.priceZar * quantity).toLocaleString('en-ZA')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-6 py-5 border-t border-[#E2E2DA] bg-white">
          <div className="flex items-baseline justify-between mb-4">
            <span className="text-sm text-[#4A554E]">Estimated Farmgate Subtotal</span>
            <span className="font-mono tabular-nums text-lg font-semibold text-[#17201B]">
              R {estimatedTotal.toLocaleString('en-ZA')}
            </span>
          </div>
          <button
            type="button"
            onClick={onProceedToOrderForm}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <span>Complete Order Inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
