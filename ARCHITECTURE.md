# NFT Certificates - System Architecture

This document outlines the technical architecture and data flow for the NFT Certificates decentralized application (dApp).

## 1. High-Level Architecture

The system follows a standard Web3 application architecture, consisting of a decentralized storage layer, a blockchain consensus layer, and a client-side frontend layer.

```mermaid
flowchart TD
    subgraph Frontend Client
        B[React Application]
        C[Ethers.js / Web3 Provider]
        B <--> C
    end

    subgraph Decentralized Storage
        IPFS[IPFS via Pinata]
    end

    subgraph Blockchain Layer
        D[NFTCertificate Smart Contract]
        E[Ethereum Blockchain]
        F[(On-chain Storage)]
        D --> E
        D <--> F
    end

    A[Admin / Issuer] -->|1. Uploads Image/Metadata| IPFS
    IPFS -->|Returns CID (IPFS URI)| A
    A -->|2. Inputs URI & Recipient| B
    C -->|3. Signs Transaction (MetaMask)| D
    
    G[Verifier / Public User] -->|Queries Token ID| B
    B -->|Calls View Function| D
```

## 2. Component Breakdown

### 2.1 Frontend (Client-Side)
- **Framework:** React.js
- **Web3 Integration:** Ethers.js
- **Wallet Provider:** MetaMask (via `window.ethereum`)
- **Responsibilities:**
  - Provides a UI for issuers to input certificate details and mint NFTs.
  - Provides a UI for verifiers to enter a Token ID and view the certificate's authenticity and metadata.
  - Handles the formatting of parameters and sending them to the Ethereum network via the injected Web3 provider.

### 2.2 Smart Contract (Blockchain Layer)
- **Language:** Solidity (`^0.8.28`)
- **Standards:** ERC-721 (Non-Fungible Token), `ERC721URIStorage`, `Ownable`.
- **Core Functions:**
  - `issueCertificate(address recipient, string memory tokenURI, string memory details)`: A restricted function (onlyOwner) that mints a new token, assigns it to the recipient, and maps it to the IPFS URI.
  - `getCertificateDetails(uint256 tokenId)`: A public view function that returns the stored metadata, validating the certificate's existence on-chain.

### 2.3 Decentralized Storage (Off-Chain)
- **Network:** InterPlanetary File System (IPFS)
- **Gateway/Service:** Pinata
- **Responsibilities:**
  - Storing the actual certificate image files and JSON metadata files.
  - Returns a unique Content Identifier (CID) hash that is subsequently permanently recorded on the blockchain via the smart contract.

## 3. Core Workflows

### 3.1 Minting (Issuing) Workflow
1. **Asset Preparation:** The issuer uploads the visual certificate (e.g., a PNG/PDF) and a JSON metadata file containing student details to IPFS via Pinata.
2. **Transaction Initiation:** The issuer opens the React frontend, enters the recipient's wallet address and the generated IPFS CID.
3. **Signing & Execution:** The frontend requests the issuer to sign the transaction via MetaMask. The `issueCertificate` function is executed on the smart contract.
4. **Confirmation:** The smart contract updates its state, assigning the NFT to the recipient and emitting a `Transfer` event.

### 3.2 Verification Workflow
1. **Query:** A verifier navigates to the React frontend and inputs a given NFT Token ID.
2. **Data Fetching:** The frontend uses Ethers.js to make a read-only call to the smart contract's `getCertificateDetails` function.
3. **Rendering:** The contract returns the metadata string and the IPFS URI. The frontend parses this data, fetches the image from IPFS, and displays the verified certificate to the user.
