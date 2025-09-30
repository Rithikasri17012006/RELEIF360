import React, { useState } from "react";

const USSDDialer = () => {
  const [input, setInput] = useState("");
  const [screen, setScreen] = useState<"dialer" | "menu" | "confirmation">(
    "dialer"
  );
  const [selected, setSelected] = useState("");

  const handleKeyPress = (value: string) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDial = () => {
    if (input === "*123#") {
      setScreen("menu");
    } else {
      alert("Invalid USSD code. Try *123#");
    }
  };

  const handleMenuSelect = (option: string) => {
    setSelected(option);
    setScreen("confirmation");
  };

  return (
    <div className="bg-black text-white max-w-xs mx-auto rounded-2xl shadow-lg p-4">
      {/* Display */}
      <div className="bg-gray-800 rounded-lg p-3 h-32 flex items-center justify-center text-center">
        {screen === "dialer" && <div className="text-xl">{input || "Enter code"}</div>}

        {screen === "menu" && (
          <div className="text-left text-sm space-y-2">
            <div className="font-bold">USSD Menu</div>
            <div>1. Request Rescue</div>
            <div>2. Request Medical Aid</div>
            <div>3. Request Food/Water</div>
          </div>
        )}

        {screen === "confirmation" && (
          <div className="text-sm">
            ✅ Request for <span className="font-bold">{selected}</span> sent
            successfully!
          </div>
        )}
      </div>

      {/* Dialpad */}
      {screen === "dialer" && (
        <div className="grid grid-cols-3 gap-2 mt-4">
          {["1","2","3","4","5","6","7","8","9","*","0","#"].map((key) => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="bg-gray-700 py-4 rounded-lg text-xl font-bold hover:bg-gray-600"
            >
              {key}
            </button>
          ))}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex justify-between mt-4">
        {screen === "dialer" && (
          <>
            <button
              onClick={handleClear}
              className="bg-red-600 px-4 py-2 rounded-lg font-semibold"
            >
              Clear
            </button>
            <button
              onClick={handleDial}
              className="bg-green-600 px-4 py-2 rounded-lg font-semibold"
            >
              Dial
            </button>
          </>
        )}

        {screen === "menu" && (
          <div className="flex space-x-2">
            <button
              onClick={() => handleMenuSelect("Rescue")}
              className="bg-blue-600 px-3 py-2 rounded-lg text-sm"
            >
              1
            </button>
            <button
              onClick={() => handleMenuSelect("Medical Aid")}
              className="bg-blue-600 px-3 py-2 rounded-lg text-sm"
            >
              2
            </button>
            <button
              onClick={() => handleMenuSelect("Food/Water")}
              className="bg-blue-600 px-3 py-2 rounded-lg text-sm"
            >
              3
            </button>
          </div>
        )}

        {screen === "confirmation" && (
          <button
            onClick={() => {
              setInput("");
              setScreen("dialer");
              setSelected("");
            }}
            className="bg-yellow-500 px-4 py-2 rounded-lg font-semibold"
          >
            Back
          </button>
        )}
      </div>
    </div>
  );
};

export default USSDDialer;
