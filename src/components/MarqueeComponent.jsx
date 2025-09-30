import React from 'react';
import Bsc from '../images/bsc scan.png';
import Pancake from '../images/pancakeswaplogo-freelogovectors.net_-removebg-preview.png';
import CMC from '../images/cmc.png';
import CG from '../images/coingeecko.png';
import Dexscreener from '../images/dex screener.png';
import Trustwallet from '../images/Trust Wallet.png';
import Metamask from '../images/metamask.png';
import Gmgn from '../images/gmgn.png';
import bnb from '../images/bnb chain.png';
const MarqueeComponent = () => {
  const logos = [
    {
      id: 1,
      imageUrl: bnb,
      alt: "BNB Smart Chain"
    },
    {
      id: 2,
      imageUrl: Bsc,
      alt: "BscScan"
    },
    {
      id: 3,
      imageUrl: Pancake,
      alt: "PancakeSwap"
    },
    {
      id: 4,
      imageUrl: Gmgn,
      alt: "GMGN"
    },
    {
      id: 5,
      imageUrl: CMC,
      alt: "CoinMarketCap"
    },
    {
      id: 6,
      imageUrl: CG,
      alt: "CoinGecko"
    },
    {
      id: 7,
      imageUrl: Dexscreener,
      alt: "DexScreener"
    },
    {
      id: 8,
      imageUrl: Trustwallet,
      alt: "Trust Wallet"
    },
    {
      id: 9,
     
      imageUrl:Metamask,
      alt: "MetaMask",
      link: "https://metamask.io/"
    }
  ];

  return (
    <div className="marquee-container">
      <div className="marquee-track">
        {/* Original set */}
        {logos.map((logo) => (
          <div key={logo.id} className="marquee-item">
            <a href={logo.link}>
            <img src={logo.imageUrl} alt={logo.alt} />
            </a>
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {logos.map((logo) => (
          <div key={`dup-${logo.id}`} className="marquee-item">
            <img src={logo.imageUrl} alt={logo.alt} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeComponent;