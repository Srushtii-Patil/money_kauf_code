
import React, { useState } from "react";

function Beneficiary() {
  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [country, setCountry] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !account || !country) {
      alert("Please fill all fields");
      return;
    }

    alert("Beneficiary details submitted");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Beneficiary name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Account number"
        onChange={(e) => setAccount(e.target.value)}
      />

      <input
        placeholder="Country"
        onChange={(e) => setCountry(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Beneficiary;
