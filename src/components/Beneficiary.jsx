
import { useState } from "react";

function Beneficiary() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [account, setAccount] = useState("");
  const [swift, setSwift] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !country || !account.trim() || !swift.trim()) {
      setMessage("Please complete all fields");
      return;
    }

    setMessage("Beneficiary details validated successfully");
  }

  return (
    <div className="page">
      <h2>Beneficiary Details</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Beneficiary full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="">Select country</option>
          <option value="Germany">Germany</option>
          <option value="India">India</option>
          <option value="UAE">UAE</option>
        </select>

        <input
          placeholder="Bank account / IBAN"
          value={account}
          onChange={(e) => setAccount(e.target.value)}
        />

        <input
          placeholder="SWIFT / BIC code"
          value={swift}
          onChange={(e) => setSwift(e.target.value)}
        />

        <button type="submit">Save Beneficiary</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Beneficiary;
