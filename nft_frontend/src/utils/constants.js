export const contractAddress = "0x52A6AA8458611Ee839A7851b713FB81CB957c799";

export const contractABIObject = [
  // Replace this array with the actual ABI from `artifacts/contracts/NFTCertificate.sol/NFTCertificate.json`
  // For example:
  {
    "inputs": [
      { "internalType": "address", "name": "recipient", "type": "address" },
      { "internalType": "string", "name": "tokenURI", "type": "string" },
      { "internalType": "string", "name": "details", "type": "string" }
    ],
    "name": "issueCertificate",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "uint256", "name": "tokenId", "type": "uint256" }
    ],
    "name": "getCertificateDetails",
    "outputs": [
      { "internalType": "string", "name": "", "type": "string" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
  // Add any other functions from your ABI as needed
];
