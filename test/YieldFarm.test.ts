import { expect } from "chai";
import { ethers } from "hardhat";

describe("YieldFarm", function () {
  it("should deploy with correct token addresses", async function () {
    const [owner] = await ethers.getSigners();
    const RewardToken = await ethers.getContractFactory("RewardToken");
    const rewardToken = await RewardToken.deploy();
    const YieldFarm = await ethers.getContractFactory("YieldFarm");
    const farm = await YieldFarm.deploy(await rewardToken.getAddress(), await rewardToken.getAddress());
    expect(await farm.stakingToken()).to.equal(await rewardToken.getAddress());
  });

  it("should revert on zero stake", async function () {
    const [owner, user1] = await ethers.getSigners();
    const RewardToken = await ethers.getContractFactory("RewardToken");
    const token = await RewardToken.deploy();
    const YieldFarm = await ethers.getContractFactory("YieldFarm");
    const farm = await YieldFarm.deploy(await token.getAddress(), await token.getAddress());
    await expect(farm.connect(user1).stake(0)).to.be.revertedWith("Cannot stake 0");
  });
});
