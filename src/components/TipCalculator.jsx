import { useState } from "react";
import TipOption from "./TipOption";

const TipCalculator = ({ restaurantName }) => {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercentage, setTipPercentage] = useState(15);
  const [splitCount, setSplitCount] = useState(1);

  const bill = Number(billAmount) || 0;
  const tipAmount = bill * (tipPercentage / 100);
  const total = bill + tipAmount;
  const perPerson = total / splitCount;

  let message = "";

  if (tipPercentage === 15) {
    message = "Solid tip.";
  } else if (tipPercentage === 18) {
    message = "Nice choice.";
  } else if (tipPercentage === 20) {
    message = "Great tip!";
  } else if (tipPercentage === 25) {
    message = "Generous!";
  }

  const handleReset = () => {
    setBillAmount("");
    setTipPercentage(15);
    setSplitCount(1);
  };

  return (
    <div className="calculator">
      <h1>{restaurantName}</h1>

      <label htmlFor="bill">Bill Amount:</label>
      <input
        id="bill"
        type="number"
        placeholder="Enter bill amount"
        value={billAmount}
        onChange={(e) => setBillAmount(e.target.value)}
      />

      <h2>Select Tip Percentage</h2>
      <div className="tip-options">
        <TipOption
          percentage={15}
          onSelect={setTipPercentage}
          isSelected={tipPercentage === 15}
        />
        <TipOption
          percentage={18}
          onSelect={setTipPercentage}
          isSelected={tipPercentage === 18}
        />
        <TipOption
          percentage={20}
          onSelect={setTipPercentage}
          isSelected={tipPercentage === 20}
        />
        <TipOption
          percentage={25}
          onSelect={setTipPercentage}
          isSelected={tipPercentage === 25}
        />
      </div>

      <label htmlFor="split">Split the bill:</label>
      <input
        id="split"
        type="number"
        min="1"
        value={splitCount}
        onChange={(e) => setSplitCount(Number(e.target.value) || 1)}
      />

      <p>Tip Amount: ${tipAmount.toFixed(2)}</p>
      <p>Total: ${total.toFixed(2)}</p>
      <p>Per Person: ${perPerson.toFixed(2)}</p>
      <p className="message">{message}</p>

      <button className="reset-btn" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
};

export default TipCalculator;