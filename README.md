# DeFi Yield Farming Platform

> Decentralized yield farming protocol with ERC20 staking, time-weighted rewards, and ReentrancyGuard protection — built with Solidity 0.8.20 and Hardhat.

## 🚀 Overview

A complete DeFi yield farming smart contract system where users stake LP tokens to earn reward tokens over time. The protocol uses a time-weighted reward distribution mechanism, OpenZeppelin security patterns, and includes a React frontend for interacting with the contracts.

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌾 Stake LP Tokens | Deposit tokens to start earning rewards |
| 💰 Time-Weighted Rewards | Rewards accumulate per second based on stake |
| 🔒 ReentrancyGuard | Protection against reentrancy attacks |
| 📊 Real-Time APY | Dynamic yield calculation |
| 🦊 MetaMask Integration | Connect wallet and interact with contracts |
| ⛓️ Mainnet Fork Testing | Test against real DeFi state |
| 🚀 Deploy Scripts | One-command deployment to testnets |
| ✅ Full Test Suite | Hardhat + Chai contract tests |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Contracts | Solidity 0.8.20, OpenZeppelin |
| Framework | Hardhat |
| Testing | Hardhat + Chai + Ethers.js |
| Frontend | React, Ethers.js |
| Network | Ethereum (Sepolia testnet) |

## ⚡ Quick Start

```bash
npm install

# Compile contracts
npx hardhat compile

# Run tests
npx hardhat test

# Deploy to Sepolia
npx hardhat run scripts/deploy.ts --network sepolia

# Local development (fork mainnet)
npx hardhat node --fork $MAINNET_RPC_URL
```

### Environment Variables

| Variable | Description |
|----------|-------------|
| `MAINNET_RPC_URL` | Alchemy/Infura mainnet URL |
| `SEPOLIA_RPC_URL` | Sepolia RPC endpoint |
| `PRIVATE_KEY` | Deployer wallet private key |
| `ETHERSCAN_API_KEY` | For contract verification |

## 📄 License

MIT
