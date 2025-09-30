import React, { useState } from "react";

const DonorDialerDashboard: React.FC = () => {
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"dial" | "menu" | "donation" | "confirm">("dial");
  const [selectedDisaster, setSelectedDisaster] = useState<any>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const disasters = [
    { id: 1, name: "Cyclone Alpha", phase: "before" },
    { id: 2, name: "Flood Beta", phase: "during" },
    { id: 3, name: "Earthquake Gamma", phase: "after" }
  ];

  const donationOptions = [50, 100, 200, 500];

  const handleDial = (num: string) => {
    setCode(prev => prev + num);
  };

  const handleCall = () => {
    if (code === "*123#") {
      setStep("menu");
    } else {
      alert("Invalid code. Try *123#");
      setCode("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-80 bg-white shadow-lg rounded-xl p-4">
        {step === "dial" && (
          <div>
            <div className="text-center mb-4">
              <p className="text-lg font-semibold">Enter Code</p>
              <p className="text-2xl font-bold tracking-widest">{code || "----"}</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, "*", 0, "#"].map((num) => (
                <button
                  key={num}
                  onClick={() => handleDial(num.toString())}
                  className="bg-gray-200 p-4 rounded-full text-xl font-bold hover:bg-gray-300"
                >
                  {num}
                </button>
              ))}
            </div>
            <button
              onClick={handleCall}
              className="w-full bg-green-600 text-white py-2 rounded-lg mt-4"
            >
              Dial
            </button>
          </div>
        )}

        {step === "menu" && (
          <div>
            <h2 className="text-lg font-bold text-center mb-4">Disaster Menu</h2>
            <div className="space-y-3">
              {disasters.map((d) => (
                <button
                  key={d.id}
                  onClick={() => {
                    setSelectedDisaster(d);
                    setStep("donation");
                  }}
                  className="w-full bg-gray-100 hover:bg-gray-200 p-3 rounded-lg text-left"
                >
                  {d.name} ({d.phase.toUpperCase()})
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "donation" && (
          <div>
            <h2 className="text-lg font-bold text-center mb-4">
              {selectedDisaster?.name} - Choose Amount
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {donationOptions.map((amt) => (
                <button
                  key={amt}
                  onClick={() => {
                    setSelectedAmount(amt);
                    setStep("confirm");
                  }}
                  className="bg-blue-100 hover:bg-blue-200 p-3 rounded-lg font-semibold"
                >
                  ₹{amt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "confirm" && (
          <div className="text-center">
            <h2 className="text-lg font-bold text-green-600 mb-4">Donation Successful!</h2>
            <p className="mb-2">
              You donated <span className="font-semibold">₹{selectedAmount}</span>
            </p>
            <p className="text-sm text-gray-600">
              SMS: "Your donation to {selectedDisaster?.name} has been received."
            </p>
            <button
              onClick={() => {
                setCode("");
                setStep("dial");
              }}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorDialerDashboard;
