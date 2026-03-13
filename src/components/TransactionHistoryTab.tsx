import React, { useEffect, useState } from 'react';
import {
  Receipt,
  Download,
  Search,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  XCircle,
  X,
  CreditCard,
  MapPin,
  Package,
  SlidersHorizontal,
} from 'lucide-react';
import { Button } from './ui/Button';
interface TransactionItem {
  name: string;
  quantity: number;
  price: number;
}
interface Transaction {
  id: string;
  date: string;
  merchant: string;
  description: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'refunded' | 'failed';
  orderNumber: string;
  items: TransactionItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  paymentMethod: string;
  shippingAddress: string;
  receiptUrl?: string;
}
const MOCK_TRANSACTIONS: Transaction[] = [
{
  id: 'tx_1',
  date: '2026-02-20',
  merchant: 'Nordstrom',
  description: 'Winter Collection Gift Set',
  amount: 145.0,
  currency: 'USD',
  status: 'completed',
  orderNumber: 'ORD-2026-8832',
  items: [
  {
    name: 'Cashmere Scarf — Heather Grey',
    quantity: 1,
    price: 89.0
  },
  {
    name: 'Candle Set — Winter Pine',
    quantity: 1,
    price: 42.0
  }],

  subtotal: 131.0,
  tax: 9.0,
  shipping: 5.0,
  paymentMethod: 'Visa •••• 4242',
  shippingAddress: '123 Main Street, Madison, WI 53703'
},
{
  id: 'tx_2',
  date: '2026-02-14',
  merchant: 'Sephora',
  description: "Valentine's Day Special Bundle",
  amount: 89.5,
  currency: 'USD',
  status: 'completed',
  orderNumber: 'ORD-2026-7721',
  items: [
  {
    name: 'Perfume Mini Set — Floral',
    quantity: 1,
    price: 58.0
  },
  {
    name: 'Lip Gloss Duo',
    quantity: 1,
    price: 24.0
  }],

  subtotal: 82.0,
  tax: 7.5,
  shipping: 0,
  paymentMethod: 'Visa •••• 4242',
  shippingAddress: '123 Main Street, Madison, WI 53703'
},
{
  id: 'tx_3',
  date: '2026-02-10',
  merchant: 'Apple Store',
  description: 'AirPods Pro (2nd Gen)',
  amount: 249.0,
  currency: 'USD',
  status: 'pending',
  orderNumber: 'ORD-2026-6654',
  items: [
  {
    name: 'AirPods Pro (2nd Generation)',
    quantity: 1,
    price: 249.0
  }],

  subtotal: 249.0,
  tax: 0,
  shipping: 0,
  paymentMethod: 'Mastercard •••• 8891',
  shippingAddress: '456 Oak Ave, Madison, WI 53711'
},
{
  id: 'tx_4',
  date: '2026-01-28',
  merchant: 'Amazon',
  description: 'Kindle Paperwhite Signature Edition',
  amount: 189.99,
  currency: 'USD',
  status: 'refunded',
  orderNumber: 'ORD-2026-5590',
  items: [
  {
    name: 'Kindle Paperwhite Signature Edition',
    quantity: 1,
    price: 189.99
  }],

  subtotal: 189.99,
  tax: 0,
  shipping: 0,
  paymentMethod: 'Visa •••• 4242',
  shippingAddress: '123 Main Street, Madison, WI 53703'
},
{
  id: 'tx_5',
  date: '2026-01-15',
  merchant: 'Williams Sonoma',
  description: 'Le Creuset Signature Dutch Oven',
  amount: 420.0,
  currency: 'USD',
  status: 'completed',
  orderNumber: 'ORD-2026-4412',
  items: [
  {
    name: 'Le Creuset Signature Dutch Oven — Flame',
    quantity: 1,
    price: 379.95
  },
  {
    name: 'Gift Wrapping',
    quantity: 1,
    price: 8.0
  }],

  subtotal: 387.95,
  tax: 27.05,
  shipping: 5.0,
  paymentMethod: 'Visa •••• 4242',
  shippingAddress: '789 Elm St, Chicago, IL 60601'
}];

function ReceiptModal({
  isOpen,
  onClose,
  transaction




}: {isOpen: boolean;onClose: () => void;transaction: Transaction | null;}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  if (!isOpen || !transaction) return null;
  const tx = transaction;
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: tx.currency
    }).format(amount);
  };
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'pending':
        return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'refunded':
        return 'text-slate-500 bg-slate-100 border-slate-200';
      case 'failed':
        return 'text-red-600 bg-red-50 border-red-100';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-100';
    }
  };
  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-3.5 w-3.5" />;
      case 'pending':
        return <Clock className="h-3.5 w-3.5" />;
      case 'refunded':
        return <ArrowUpRight className="h-3.5 w-3.5" />;
      case 'failed':
        return <XCircle className="h-3.5 w-3.5" />;
      default:
        return null;
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 sm:p-6 md:p-8 overflow-y-auto">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose} />

      <div className="relative bg-[#FAF8F5] rounded-none shadow-xl border border-[#D8CEC1] w-full max-w-lg min-w-0 p-5 sm:p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-6">
          <div className="min-w-0 flex-1">
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif"
              }}
              className="text-[24px] font-normal text-[#1C1C28]">
              Receipt
            </h3>
            <p className="text-xs text-[#8A8A8A] mt-1 font-mono">
              {tx.orderNumber}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-[#8A8A8A] hover:text-[#1C1C28] transition-colors p-1">

            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto min-w-0">
          {/* Merchant & Status */}
          <div className="flex items-center justify-between gap-3 mb-5 min-w-0">
            <div className="min-w-0 flex-1">
              <p
              className="text-base font-normal text-[#1C1C28] break-words"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {tx.merchant}
            </p>
              <p className="text-xs text-[#8A8A8A]">{formatDate(tx.date)}</p>
            </div>
            <span
              className={`inline-flex flex-shrink-0 items-center gap-1 px-2.5 py-1 rounded text-[10px] font-medium uppercase tracking-wide border ${getStatusColor(tx.status)}`}>

              {getStatusIcon(tx.status)}
              {tx.status}
            </span>
          </div>

          <div className="h-px bg-[#D8CEC1] my-4" />

          {/* Items */}
          <section className="py-4">
            <h4 className="text-sm font-normal normal-case tracking-normal text-[#1C1C28] mb-2 flex items-center gap-3">
              <Package className="h-3.5 w-3.5 text-[#A89582]" />
              Items
            </h4>
            <div className="space-y-2">
              {tx.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between gap-4 min-w-0">
                  <div className="flex-1 min-w-0 overflow-hidden">
                    <p className="text-sm text-[#1C1C28] break-words">{item.name}</p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-[#8A8A8A]">Qty: {item.quantity}</p>
                    )}
                  </div>
                  <p className="text-sm text-[#1C1C28] flex-shrink-0">{formatCurrency(item.price)}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="h-px bg-[#D8CEC1] my-4" />

          {/* Totals */}
          <section className="py-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#5A5A5A]">Subtotal</span>
                <span className="text-[#1C1C28]">{formatCurrency(tx.subtotal)}</span>
              </div>
              {tx.shipping > 0 ? (
                <div className="flex justify-between text-sm">
                  <span className="text-[#5A5A5A]">Shipping</span>
                  <span className="text-[#1C1C28]">{formatCurrency(tx.shipping)}</span>
                </div>
              ) : (
                <div className="flex justify-between text-sm">
                  <span className="text-[#5A5A5A]">Shipping</span>
                  <span className="text-emerald-600 text-xs font-medium">Free</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-[#5A5A5A]">Tax</span>
                <span className="text-[#1C1C28]">{formatCurrency(tx.tax)}</span>
              </div>
            </div>
            <div className="h-px bg-[#D8CEC1] my-2" />
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm font-bold text-[#1C1C28]">Total</span>
              <span
                className={`text-lg font-medium ${tx.status === 'refunded' ? 'text-[#8A8A8A] line-through' : 'text-[#1C1C28]'}`}
                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {formatCurrency(tx.amount)}
              </span>
            </div>
          </section>

          <div className="h-px bg-[#D8CEC1] my-4" />

          {/* Payment & Shipping */}
          <section className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-5 min-w-0">
            <div className="min-w-0">
              <h4 className="text-sm font-normal normal-case tracking-normal text-[#1C1C28] mb-2 flex items-center gap-3">
                <CreditCard className="h-3.5 w-3.5 flex-shrink-0 text-[#A89582]" />
                Payment
              </h4>
              <p className="text-sm text-[#5A5A5A] break-words">{tx.paymentMethod}</p>
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-normal normal-case tracking-normal text-[#1C1C28] mb-2 flex items-center gap-3">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-[#A89582]" />
                Shipped to
              </h4>
              <p className="text-sm text-[#5A5A5A] leading-relaxed break-words">{tx.shippingAddress}</p>
            </div>
          </section>

          <div className="h-px bg-[#D8CEC1] my-4" />
        </div>

        {/* Footer Actions */}
        <div className="pt-5 flex flex-wrap items-center gap-4 sm:gap-8 md:gap-12">
          <button
            className="flex items-center justify-center gap-3 rounded-none px-6 sm:px-8 py-[8px] bg-[#1A2530] hover:bg-[#2a3540] text-white font-sans font-normal uppercase tracking-[2px] text-[14px] transition-colors whitespace-nowrap"
            style={{
              fontFamily: "'Karla', sans-serif"
            }}>

            <Download className="h-3.5 w-3.5" />
            Download Receipt
          </button>
          <button
            onClick={onClose}
            className="text-sm text-[#A89582] hover:text-[#8A8A8A] transition-colors ml-[10px]">

            Close
          </button>
        </div>
      </div>
    </div>);

}
export function TransactionHistoryTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
  useState<Transaction | null>(null);
  const filteredTransactions = MOCK_TRANSACTIONS.filter((tx) => {
    const matchesSearch =
    tx.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || tx.status === filterStatus;
    return matchesSearch && matchesFilter;
  });
  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'pending':
        return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'refunded':
        return 'text-slate-500 bg-slate-100 border-slate-200 line-through decoration-slate-400';
      case 'failed':
        return 'text-red-600 bg-red-50 border-red-100';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-100';
    }
  };
  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-3.5 w-3.5" />;
      case 'pending':
        return <Clock className="h-3.5 w-3.5" />;
      case 'refunded':
        return <ArrowUpRight className="h-3.5 w-3.5" />;
      case 'failed':
        return <XCircle className="h-3.5 w-3.5" />;
      default:
        return null;
    }
  };
  return (
    <div className="min-h-[400px]">
      <div className="mb-8">
        <h2 className="page-title">

          Transaction History
        </h2>
        <p className="text-sm text-[#8A8A8A] mt-1 font-sans">
          View your past purchases and download receipts.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-row gap-2 mb-6">
        <div className="relative flex-1 min-w-0">
          <input
            type="text"
            placeholder="Search merchant, item, or order #"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 md:h-[40px] py-2 md:py-2.5 pl-3 md:pl-4 pr-8 md:pr-10 bg-white border border-[#D8CEC1] text-xs md:text-sm text-[#1C1C28] placeholder:text-[#A89582] focus:outline-none focus:border-[#1C1C28] transition-colors rounded-none box-border" />
          <Search className="absolute right-2.5 md:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 md:h-[18px] md:w-[18px] text-[#8CA9C4]" />
        </div>
        <div className="relative pl-0 flex-shrink-0">
          <div className="relative w-[100px] sm:w-[120px] md:w-[160px]">
            <button
              type="button"
              onClick={() => setFilterDropdownOpen((o) => !o)}
              className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-3 h-9 md:h-[40px] w-full py-2 md:py-2.5 pl-0 pr-0 bg-white border border-[#D8CEC1] text-xs md:text-sm text-[#1C1C28] hover:border-[#1C1C28] transition-colors rounded-none box-border"
            >
              <SlidersHorizontal className="h-5 w-5 text-[#8CA9C4] flex-shrink-0" />
              <span className="capitalize truncate min-w-0">{filterStatus}</span>
            </button>
            {filterDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" aria-hidden onClick={() => setFilterDropdownOpen(false)} />
                <ul className="absolute top-full left-0 right-0 mt-1 z-20 w-full bg-white border border-[#D8CEC1] rounded-none shadow-sm max-h-64 overflow-y-auto">
                {['all', 'completed', 'pending', 'refunded'].map((status) => (
                  <li key={status}>
                    <button
                      type="button"
                      onClick={() => {
                        setFilterStatus(status);
                        setFilterDropdownOpen(false);
                      }}
                      className={`w-full py-2.5 pr-4 pl-5 text-left text-sm capitalize transition-colors hover:bg-[#F5F3EF] ${filterStatus === status ? 'bg-[#F5F3EF] text-[#1C1C28] font-medium' : 'text-[#5A5A5A]'}`}
                    >
                      {status}
                    </button>
                  </li>
                ))}
              </ul>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-6">
        {filteredTransactions.length > 0 ?
        filteredTransactions.map((tx) =>
        <button
          key={tx.id}
          type="button"
          onClick={() => setSelectedTransaction(tx)}
          className="group w-full text-left bg-white border border-[#D8CEC1] p-5 hover:border-[#D8CEC1] hover:shadow-sm transition-all cursor-pointer">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Left: Info */}
                <div className="flex items-start gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-base font-medium text-[#A89582]">
                        {tx.merchant}
                      </h4>
                      <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium uppercase tracking-wide border ${getStatusColor(tx.status)}`}>

                        {getStatusIcon(tx.status)}
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#5A5A5A] mb-1">
                      {tx.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-[#8A8A8A]">
                      <span>{formatDate(tx.date)}</span>
                      <span className="w-1 h-1 rounded-full bg-[#A89582]" />
                      <span className="font-mono">{tx.orderNumber}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Amount */}
                <div className="flex items-baseline justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F0EDE8]">
                  <span
                className={`text-lg font-normal ${tx.status === 'refunded' ? 'text-[#8A8A8A] line-through decoration-1' : 'text-[#1C1C28]'}`}
                style={{
                  fontFamily: "'Cormorant Garamond', serif"
                }}>

                    {formatCurrency(tx.amount, tx.currency)}
                  </span>
                  <span className="text-xs text-[#8CA9C4] group-hover:text-[#6B9AB8] transition-colors uppercase tracking-wider font-bold">
                    View →
                  </span>
                </div>
              </div>
            </button>
        ) :

        <div className="text-center py-16 bg-[#F9F8F6] border border-dashed border-[#D8CEC1]">
            <div className="h-12 w-12 rounded-full bg-[#EAE6E0] flex items-center justify-center mx-auto mb-4">
              <Search className="h-6 w-6 text-[#8A8A8A]" />
            </div>
            <h3
            className="text-lg font-medium text-[#1C1C28] mb-1"
            style={{
              fontFamily: "'Cormorant Garamond', serif"
            }}>

              No transactions found
            </h3>
            <p className="text-sm text-[#8A8A8A]">
              Try adjusting your search or filters.
            </p>
            <button
            onClick={() => {
              setSearchQuery('');
              setFilterStatus('all');
            }}
            className="mt-4 text-xs font-bold uppercase tracking-wider text-[#8CA9C4] hover:text-[#7A98B3]">

              Clear Filters
            </button>
          </div>
        }
      </div>

      {/* Footer */}
      {filteredTransactions.length > 0 &&
      <div className="mt-6 text-center">
          <p className="text-xs text-[#8A8A8A]">
            Showing {filteredTransactions.length} recent transactions
          </p>
        </div>
      }

      {/* Receipt Detail Modal */}
      <ReceiptModal
        isOpen={!!selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        transaction={selectedTransaction} />

    </div>);

}