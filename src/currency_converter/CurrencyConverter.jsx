import { useState, useMemo } from "react";

const EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7,
};

const CurrencyConverter = () => {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  const amountInUSD = useMemo(() => {
    const currentAmount = amount === "" ? 0 : amount;
    return currentAmount / EXCHANGE_RATES[fromCurrency];
  }, [amount, fromCurrency]);

  const finalResult = amountInUSD * EXCHANGE_RATES[toCurrency];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4">
      <div className="bg-slate-800 p-6 rounded-xl shadow-xl border border-slate-700 w-full max-w-md">
        <h2 className="text-xl font-semibold text-sky-400 text-center mb-6 tracking-wide">
          Currency Converter
        </h2>

        <div className="mb-5">
          <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            Amount
          </label>
          <input
            type="number"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-lg focus:outline-none focus:border-sky-500 transition-colors"
            value={amount}
            onChange={(e) => {
              const val = e.target.value;
              setAmount(val === "" ? "" : Number(val));
            }}
            placeholder="0.00"
          />
        </div>

        <div className="grid grid-cols-3 items-center gap-3 mb-6">
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              From
            </label>
            <select
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white cursor-pointer focus:outline-none focus:border-sky-500"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="JPY">JPY</option>
            </select>
          </div>

          <div className="text-center text-slate-500 font-bold text-xl mt-6">
            &rarr;
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
              To
            </label>
            <select
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white cursor-pointer focus:outline-none focus:border-sky-500"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="JPY">JPY</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg border border-dashed border-sky-500/40 text-center">
          <p className="text-xs text-slate-400 mb-1">Converted Amount</p>
          <p className="text-2xl font-bold text-emerald-400 tracking-wide">
            {finalResult.toFixed(2)} {toCurrency}
          </p>
        </div>

        <div className="flex justify-center gap-2 mt-4">
          <span className="text-[10px] bg-slate-900 text-slate-400 px-2 py-1 rounded">
            React Hooks{" "}
          </span>
          <span className="text-[10px] bg-indigo-950 text-indigo-400 px-2 py-1 rounded">
            Optimized (useMemo)
          </span>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
