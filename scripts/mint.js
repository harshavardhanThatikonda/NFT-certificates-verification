import React, { useState } from 'react';
import { ethers } from 'ethers';
import { useState } from 'react';

const MintButton = () => {
  const [minting, setMinting] = useState(false);
  const [tokenId, setTokenId] = useState(null);

  const handleMint = async () => {
    try {
      setMinting(true);
      const provider = new ethers.JsonRpcProvider(process.env.ALCHEMY_RPC_URL);
      const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
      const NFTCertificate = new ethers.Contract("0x52A6AA8458611Ee839A7851b713FB81CB957c799", contractJson.abi, wallet);

      const recipient = "0x621c46aA140564633B734c24a7D0cD05A827dF34";
      const metadataURI = "ipfs://bafkreiea4n66z6uypmjqprhwup2lhhoorkmhtrvvq46iqcimxg4cnhuxd4";
      const details = "Certificate of Completion - Blockchain Basics";

      const tx = await NFTCertificate.issueCertificate(recipient, metadataURI, details);
      const receipt = await tx.wait();

      const iface = new ethers.Interface(contractJson.abi);
      let tokenId = null;

      for (const log of receipt.logs) {
        try {
          const parsedLog = iface.parseLog(log);
          if (parsedLog.name === "Transfer") {
            tokenId = parsedLog.args.tokenId.toString();
            break;
          }
        } catch (e) {
          continue;
        }
      }

      if (tokenId) {
        setTokenId(tokenId);
        console.log("Minted successfully! Token ID:", tokenId);
      } else {
        console.error("Transfer event not found.");
      }
    } catch (err) {
      console.error("Minting failed:", err);
    } finally {
      setMinting(false);
    }
  };

  return (
    <div>
      <button onClick={handleMint} disabled={minting}>
        {minting ? "Minting..." : "Mint Certificate"}
      </button>
      {tokenId && <div>Minted Token ID: {tokenId}</div>}
    </div>
  );
};

export default MintButton;
