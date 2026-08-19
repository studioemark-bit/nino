import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  DollarSign,
  CreditCard,
  Building2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DepositView: React.FC = () => {
  const { depositAccount, requestPayout } = useApp();

  const [withdrawAmount, setWithdrawAmount] = useState('250.00');
  const [withdrawMethod, setWithdrawMethod] = useState<'paypal' | 'bank_transfer'>('paypal');
  const [paypalEmail, setPaypalEmail] = useState(depositAccount.paypalEmail || 'payouts@visionbots.io');
  const [bankAccount, setBankAccount] = useState(depositAccount.bankAccountNumber || '•••• 8839');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(withdrawAmount);
    if (isNaN(amt) || amt <= 0 || amt > depositAccount.balance) return;

    setIsProcessing(true);
    setTimeout(() => {
      requestPayout(amt, withdrawMethod);
      setIsProcessing(false);
      setSuccessMsg(`Payout request of $${amt.toFixed(2)} via ${withdrawMethod === 'paypal' ? 'PayPal' : 'Bank Transfer'} submitted successfully.`);
      confetti({ particleCount: 70, spread: 60 });
      setTimeout(() => setSuccessMsg(null), 5000);
    }, 900);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Header */}
      <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl shadow-xl space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <Wallet className="w-5 h-5" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Deposit & Creator Payouts Hub</h1>
        </div>
        <p className="text-xs text-slate-400">
          Financial dashboard to receive and withdraw earnings from sold applications via PayPal or Direct Bank Transfer.
        </p>
      </div>

      {/* Balance Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg space-y-2">
          <span className="text-xs font-semibold text-slate-400">Available Balance</span>
          <div className="text-3xl font-black text-white font-mono">
            ${depositAccount.balance.toFixed(2)}
          </div>
          <p className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
            <CheckCircle2 className="w-3 h-3" /> Ready for immediate payout
          </p>
        </div>

        <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg space-y-2">
          <span className="text-xs font-semibold text-slate-400">Pending Escrow</span>
          <div className="text-3xl font-black text-slate-300 font-mono">
            ${depositAccount.pendingBalance.toFixed(2)}
          </div>
          <p className="text-[11px] text-slate-500 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Auto-clears within 24 hours of transfer
          </p>
        </div>

        <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg space-y-2">
          <span className="text-xs font-semibold text-slate-400">Lifetime Earnings</span>
          <div className="text-3xl font-black text-indigo-400 font-mono">
            ${depositAccount.totalEarned.toFixed(2)}
          </div>
          <p className="text-[11px] text-indigo-300 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> 100% creator share (0% commission)
          </p>
        </div>
      </div>

      {/* Main Payout Request & Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Payout Form (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-sm">Request Payout</h3>
            <p className="text-xs text-slate-400">Select payment method and specify amount</p>
          </div>

          {successMsg && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleWithdraw} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Payout Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setWithdrawMethod('paypal')}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    withdrawMethod === 'paypal'
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="font-bold text-xs">PayPal Payout</p>
                    <p className="text-[10px] text-slate-400">Instant transfer</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setWithdrawMethod('bank_transfer')}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    withdrawMethod === 'bank_transfer'
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="font-bold text-xs">Direct Bank Wire</p>
                    <p className="text-[10px] text-slate-400">ACH / SEPA transfer</p>
                  </div>
                </button>
              </div>
            </div>

            {withdrawMethod === 'paypal' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">PayPal Account Email</label>
                <input
                  type="email"
                  value={paypalEmail}
                  onChange={(e) => setPaypalEmail(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Routing & Account Number</label>
                <input
                  type="text"
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                  required
                />
              </div>
            )}

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label className="font-semibold text-slate-300">Amount (USD)</label>
                <button
                  type="button"
                  onClick={() => setWithdrawAmount(depositAccount.balance.toFixed(2))}
                  className="text-indigo-400 hover:underline font-bold text-[10px]"
                >
                  Withdraw All (${depositAccount.balance.toFixed(2)})
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input
                  type="number"
                  step="0.01"
                  max={depositAccount.balance}
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-bold text-white font-mono focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing || depositAccount.balance <= 0}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>{isProcessing ? 'Transmitting Payout...' : 'Submit Payout Request'}</span>
            </button>
          </form>
        </div>

        {/* Transaction History (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-white text-sm">Payout & Sale History</h3>
            <span className="text-[10px] text-slate-400 font-mono">{depositAccount.transactions.length} records</span>
          </div>

          <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {depositAccount.transactions.map((tx) => (
              <div
                key={tx.id}
                className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      tx.type === 'sale_deposit'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-indigo-500/10 text-indigo-400'
                    }`}
                  >
                    {tx.type === 'sale_deposit' ? <ArrowDownLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <p className="font-bold text-white line-clamp-1">{tx.description}</p>
                    <p className="text-[10px] text-slate-400 font-mono">
                      {new Date(tx.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`font-mono font-bold ${
                      tx.type === 'sale_deposit' ? 'text-emerald-400' : 'text-slate-300'
                    }`}
                  >
                    {tx.type === 'sale_deposit' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </span>
                  <p className="text-[9px] text-slate-500 uppercase font-semibold">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
