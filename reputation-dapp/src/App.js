import React, { useState } from "react";
import { ethers } from "ethers";
import Web3Modal from "web3modal";
import { Connection, clusterApiUrl, PublicKey } from "@solana/web3.js";

const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
const abi = [
  "function setReputation(uint256 score) external",
  "function getReputation(address user) external view returns (uint256)"
];

function App() {
  const [ethAddress, setEthAddress] = useState("");
  const [solAddress, setSolAddress] = useState("");
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState("");

  // Connect Ethereum Wallet
  const connectEthereum = async () => {
    const web3Modal = new Web3Modal();
    const connection = await web3Modal.connect();
    const provider = new ethers.providers.Web3Provider(connection);
    const signer = provider.getSigner();
    const address = await signer.getAddress();
    setEthAddress(address);

    // Get balance
    const balance = await provider.getBalance(address);
    const ethBal = parseFloat(ethers.utils.formatEther(balance));

    // Mock txCount as random (to keep simple)
    const txCount = Math.floor(Math.random() * 20);

    // Add to score
    const ethScore = ethBal * 10 + txCount;
    setScore(prev => prev + ethScore);
  };

  // Connect Solana Wallet (Phantom)
  const connectSolana = async () => {
    if (window.solana && window.solana.isPhantom) {
      const resp = await window.solana.connect();
      const pubkey = resp.publicKey.toString();
      setSolAddress(pubkey);

      const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
      const balance = await connection.getBalance(new PublicKey(pubkey));
      const solBal = balance / 1e9; // lamports to SOL

      const solScore = solBal * 5;
      setScore(prev => prev + solScore);
    } else {
      alert("Please install Phantom Wallet for Solana!");
    }
  };

  // Anchor reputation on ZetaChain
  const anchorReputation = async () => {
    try {
      const web3Modal = new Web3Modal();
      const connection = await web3Modal.connect();
      const provider = new ethers.providers.Web3Provider(connection);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(contractAddress, abi, signer);

      const tx = await contract.setReputation(Math.floor(score));
      await tx.wait();

      setStatus(`Anchored on ZetaChain! TX: ${tx.hash}`);
    } catch (err) {
      console.error(err);
      setStatus("Error anchoring reputation.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🌐 Omnichain Identity & Reputation</h2>

      <button onClick={connectEthereum}>Connect Ethereum Wallet</button>
      <p>ETH Address: {ethAddress}</p>

      <button onClick={connectSolana}>Connect Solana Wallet</button>
      <p>SOL Address: {solAddress}</p>

      <h3>Reputation Score: {Math.floor(score)}</h3>

      <button onClick={anchorReputation}>Anchor on ZetaChain</button>
      <p>{status}</p>
    </div>
  );
}

export default App;
