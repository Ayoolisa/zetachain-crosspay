import React, { useState } from "react";
import { ethers } from "ethers";

const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
const abi = [
  "function getReputation(address user) external view returns (uint256)"
];

function Verifier() {
  const [wallet, setWallet] = useState("");
  const [result, setResult] = useState("");

  const checkReputation = async () => {
    const provider = new ethers.providers.JsonRpcProvider("https://rpc.athens3.zetachain.com");
    const contract = new ethers.Contract(contractAddress, abi, provider);

    const score = await contract.getReputation(wallet);
    setResult(score.toString());

    if (score >= 70) {
      alert("✅ Access Granted — Score is " + score);
    } else {
      alert("❌ Access Denied — Score is " + score);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔍 Reputation Verifier</h2>
      <input
        type="text"
        placeholder="Enter wallet address"
        value={wallet}
        onChange={(e) => setWallet(e.target.value)}
      />
      <button onClick={checkReputation}>Check</button>
      <p>Score: {result}</p>
    </div>
  );
}

export default Verifier;
