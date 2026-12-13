const hre = require("hardhat");

async function main() {
  const recipient = "0x621c46aA140564633B734c24a7D0cD05A827dF34"; // Replace with actual recipient
  const contractAddress = "0x59B647c09b3C3B81b521b1d9bd40Fc76B5241350"; // Replace with your contract address

  const nft = await hre.ethers.getContractAt("NFTCertificate", contractAddress);

  const balance = await nft.balanceOf(recipient);
  console.log("Balance:", balance.toString()); // Just to verify

  const lastIndex = balance.sub(1); // .sub() works only on BigNumber
  const tokenId = await nft.tokenOfOwnerByIndex(recipient, lastIndex);
  console.log("Last Token ID minted:", tokenId.toString());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
