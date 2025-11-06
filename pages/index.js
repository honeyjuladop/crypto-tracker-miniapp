import React, { useEffect, useState } from "react";

export default function Home() {
  const [prices, setPrices] = useState({});
  
  useEffect(() => {
    fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,base&vs_currencies=usd")
      .then(res => res.json())
      .then(data => setPrices(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Crypto Quick Tracker 🚀</h1>
      {Object.keys(prices).length === 0 ? (
        <p>Loading prices...</p>
      ) : (
        <ul>
          <li>Bitcoin: ${prices.bitcoin.usd}</li>
          <li>Ethereum: ${prices.ethereum.usd}</li>
          <li>Base: ${prices.base.usd}</li>
        </ul>
      )}
      <p>Powered by Coingecko API</p>
    </div>
  );
}
