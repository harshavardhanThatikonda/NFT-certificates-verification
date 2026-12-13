const hre = require("hardhat");

async function main() {
  const NFTCertificate = await hre.ethers.getContractFactory("NFTCertificate");
  const contract = await NFTCertificate.deploy();
  await contract.waitForDeployment();
  console.log("✅ Deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
