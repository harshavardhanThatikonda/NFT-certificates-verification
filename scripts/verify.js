const hre = require("hardhat");

async function main() {
  const contractAddress = "0x52A6AA8458611Ee839A7851b713FB81CB957c799"; // your deployed contract
  const tokenId = 7;

  const nftCert = await hre.ethers.getContractAt("NFTCertificate", contractAddress);

  const owner = await nftCert.ownerOf(tokenId);
  const tokenURI = await nftCert.tokenURI(tokenId);
  const details = await nftCert.getCertificateDetails(tokenId);

  console.log("👤 Owner:", owner);
  console.log("🔗 Token URI:", tokenURI);
  console.log("📘 Certificate Details:", details);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
