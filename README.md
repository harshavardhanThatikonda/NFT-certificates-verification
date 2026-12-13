# NFT Certificates Project Overview

## 1. Project Introduction
The **NFT Certificates** project is a decentralized application (dApp) designed to issue, store, and verify educational and professional certificates as Non-Fungible Tokens (NFTs) on the Ethereum blockchain. By leveraging decentralized storage (IPFS / Pinata) and Smart Contracts (ERC-721), the system ensures certificates are tamper-proof, verifiable, and permanently accessible.

---

## 2. Overall System Architecture & Workflow

```mermaid
flowchart TD
    A[Admin / Issuer] -->|Input Metadata & IPFS CID| B[Frontend React Application]
    B -->|MetaMask Wallet Authorization| C[Ethers.js / Web3 Provider]
    C -->|Interact with Smart Contract| D[NFTCertificate Smart Contract]
    D -->|Mint ERC-721 NFT| E[Ethereum Blockchain / Local Network]
    D -->|Store Certificate Mapping| F[On-chain Metadata Storage]
    G[Verifier / Public User] -->|Query Token ID & Recipient| B
    B -->|Call View Function| D
    D -->|Return Details| B
```

1. **Upload Metadata to IPFS**: Certificate images and details are uploaded to IPFS (via Pinata) to generate a Content Identifier (CID).
2. **Issue / Mint Certificate**: Authorized contract owners invoke `issueCertificate()` with the recipient address, IPFS URI, and details.
3. **Verification**: Anyone can query the smart contract using `getCertificateDetails(tokenId)` or checking token ownership to verify validity without centralized intermediaries.

---

## 3. Code Directory Structure & Component Checks

Below is a complete breakdown of which code file checks and executes specific functions in the project:

### 3.1 Smart Contracts (`contracts/`)
* **[NFTCertificate.sol](file:///e:/Personal%20Projectd/nft-certificates/nft-certificates/contracts/NFTCertificate.sol)**
  * **Role**: The core ERC-721 smart contract handling certificate issuance and verification.
  * **What code checks what work**:
    * `Ownable(msg.sender)`: Ensures only the contract deployer/owner can mint certificates.
    * `issueCertificate(recipient, tokenURI, details)`: Mints a unique token ID to `recipient`, binds `tokenURI` via `ERC721URIStorage`, and records metadata in `certificateData[tokenId]`.
    * `getCertificateDetails(uint256 tokenId)`: Public view function allowing anyone to verify stored details for a given `tokenId`.

---

### 3.2 Deployment & Backend Automation Scripts (`scripts/`)
* **[deploy.js](file:///e:/Personal%20Projectd/nft-certificates/nft-certificates/scripts/deploy.js)**
  * **Role**: Compiles and deploys `NFTCertificate.sol` onto the target network (Hardhat Localhost, Sepolia testnet, or Ethereum Mainnet).
* **[mint.js](file:///e:/Personal%20Projectd/nft-certificates/nft-certificates/scripts/mint.js)**
  * **Role**: Script for automated minting using RPC provider and private keys.
  * **What code checks what work**:
    * `new ethers.Wallet(process.env.PRIVATE_KEY, provider)`: Connects an authorized wallet.
    * `NFTCertificate.issueCertificate(...)`: Mints the certificate directly via script.
    * Parses logs for the `Transfer` event to confirm minting success and extract the newly assigned `tokenId`.
* **[verify.js](file:///e:/Personal%20Projectd/nft-certificates/nft-certificates/scripts/verify.js)**
  * **Role**: Terminal verification script. Checks on-chain data for a specific `tokenId` using `getCertificateDetails()`.
* **[getTokenId.js](file:///e:/Personal%20Projectd/nft-certificates/nft-certificates/scripts/getTokenId.js)**
  * **Role**: Utility script to fetch contract logs and map transaction hashes to minted token IDs.

---

### 3.3 Web Frontend (`nft_frontend/`)
* **[App.js](file:///e:/Personal%20Projectd/nft-certificates/nft-certificates/nft_frontend/src/App.js)**
  * **Role**: User interface for both issuers and verifiers.
  * **What code checks what work**:
    * `window.ethereum`: Checks if MetaMask or a Web3 browser extension is installed.
    * `login()`: Prompts user to connect MetaMask wallet via `eth_requestAccounts`.
    * `mintCertificate()`: Reads user inputs (`cid`, `recipientAddress`, `studentName`, `courseName`), sends a mint transaction via contract `signer`, and waits for receipt confirmation.
    * `verifyCertificate()`: Calls smart contract's `getCertificateDetails(verifyTokenId)` to render certificate information on screen.
* **[hardhat.config.js](file:///e:/Personal%20Projectd/nft-certificates/nft-certificates/hardhat.config.js)**
  * **Role**: Configures Solidity compiler options, network RPC endpoints, and account keys.

---

## 4. Key Technologies
* **Solidity (`^0.8.28`)**: Smart contract language.
* **OpenZeppelin Contracts**: Modular security standards for standard ERC-721 tokens and ownership management.
* **Hardhat**: Development environment for building, testing, and deploying contracts.
* **React.js & Ethers.js**: Frontend user interaction and Web3 RPC integration.
