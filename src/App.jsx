
import { useState } from "react";

import Login from "./components/Login";
import CurrencyConverter from "./components/CurrencyConverter";
import Beneficiary from "./components/Beneficiary";

import "./App.css";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div className="container">
      <h1>MoneyKauf</h1>

      <nav>
        <button onClick={() => setPage("login")}>
          Login
        </button>

        <button onClick={() => setPage("converter")}>
          Currency Converter
        </button>

        <button onClick={() => setPage("beneficiary")}>
          Beneficiary
        </button>
      </nav>

      {page === "login" && <Login />}

      {page === "converter" && <CurrencyConverter />}

      {page === "beneficiary" && <Beneficiary />}
    </div>
  );
}

export default App;
