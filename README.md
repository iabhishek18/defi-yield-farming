# DeFi Yield Farming Platform

Decentralized yield farming protocol with staking, rewards, and a React frontend.

## Features
- 🌾 Stake LP tokens to earn reward tokens
- 💰 Real-time reward calculation
- 🔒 ReentrancyGuard protection
- 📊 APY tracking dashboard
- 🦊 MetaMask wallet integration
- ⛓️ Mainnet fork testing with Hardhat

## Tech Stack
- **Contracts**: Solidity 0.8.20, OpenZeppelin
- **Framework**: Hardhat, Ethers.js
- **Frontend**: React, Tailwind, Ethers.js
- **Testing**: Hardhat + Chai

## Getting Started
```bash
npm install
npx hardhat compile
npx hardhat test
npx hardhat run scripts/deploy.ts --network sepolia
```

## License
MIT
