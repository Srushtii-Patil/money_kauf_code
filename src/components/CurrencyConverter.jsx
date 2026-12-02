
import { useState } from "react";

function CurrencyConverter() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("INR");
  const [to, setTo] = useState("EUR");

  const [rate, setRate] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function convertCurrency(e) {
    e.preventDefault();

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter a valid positive amount");
      setResult(null);
      return;
    }

    if (from === to) {
      setRate(1);
      setResult(value);
      setError("");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const url =
        `https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Unable to fetch exchange rate");
      }

      const data = await response.json();

      const exchangeRate = data.rates[to];

      if (!exchangeRate) {
        throw new Error("Exchange rate not available");
      }

      const converted = value * exchangeRate;

      setRate(exchangeRate);
      setResult(converted);

    } catch (err) {
      setError(err.message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <h2>Currency Converter</h2>

      <form onSubmit={convertCurrency}>
        <input
          type="number"
          min="0"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />

        <label>From Currency</label>
        <select
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        >
          <option value="INR">INR</option>
          <option value="EUR">EUR</option>
          <option value="USD">USD</option>
          <option value="GBP">GBP</option>
        </select>

        <label>To Currency</label>
        <select
          value={to}
          onChange={(e) => setTo(e.target.value)}
        >
          <option value="EUR">EUR</option>
          <option value="INR">INR</option>
          <option value="USD">USD</option>
          <option value="GBP">GBP</option>
        </select>

        <button type="submit">Convert</button>
      </form>

      {loading && <p>Fetching exchange rate...</p>}

      {error && <p className="error">{error}</p>}

      {result !== null && (
        <div>
          <h3>
            Converted Amount: {result.toFixed(2)} {to}
          </h3>

          <p>
            1 {from} = {rate} {to}
          </p>
        </div>
      )}
    </div>
  );
}

export default CurrencyConverter;
