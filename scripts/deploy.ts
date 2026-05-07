import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const RewardToken = await ethers.getContractFactory("RewardToken");
  const rewardToken = await RewardToken.deploy();
  await rewardToken.waitForDeployment();
  console.log("RewardToken:", await rewardToken.getAddress());

  const stakingTokenAddress = process.env.STAKING_TOKEN || await rewardToken.getAddress();
  
  const YieldFarm = await ethers.getContractFactory("YieldFarm");
  const farm = await YieldFarm.deploy(stakingTokenAddress, await rewardToken.getAddress());
  await farm.waitForDeployment();
  console.log("YieldFarm:", await farm.getAddress());

  const rewardSupply = ethers.parseEther("500000");
  await rewardToken.transfer(await farm.getAddress(), rewardSupply);
  console.log("Transferred rewards to farm");
}

main().catch(console.error);
