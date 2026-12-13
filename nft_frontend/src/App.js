import React, { useState, useEffect } from 'react';
import { Web3Provider } from '@ethersproject/providers';
import { Contract } from 'ethers';
import './App.css';

// Import the contract's ABI from the generated JSON
import NFTCertificateContract from './contract/NFTCertificate.json'; 

const App = () => {
  const [account, setAccount] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mintedCertificate, setMintedCertificate] = useState(false);
  const [tokenId, setTokenId] = useState(null);
  const [certificateDetails, setCertificateDetails] = useState(null);

  const [cid, setCid] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [studentName, setStudentName] = useState("");
  const [courseName, setCourseName] = useState("");

  const [verifyTokenId, setVerifyTokenId] = useState("");
  const [verifyAddress, setVerifyAddress] = useState("");

  // Check if MetaMask is already connected
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: 'eth_accounts' })
        .then(accounts => {
          if (accounts.length > 0) {
            setAccount(accounts[0]);
            setIsLoggedIn(true);
          }
        }).catch((error) => console.log(error));
    }
  }, []);

  // Login function
  const login = async () => {
    if (window.ethereum) {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        setAccount(accounts[0]);
        setIsLoggedIn(true);
      } catch (error) {
        console.log(error);
      }
    }
  };

  // Mint Certificate function
  const mintCertificate = async () => {
    if (!account || !cid || !recipientAddress || !studentName || !courseName) {
      alert("Please fill in all the fields!");
      return;
    }

    const provider = new Web3Provider(window.ethereum);
    const signer = provider.getSigner();

    const contractAddress = "0x52A6AA8458611Ee839A7851b713FB81CB957c799";  

    const contract = new Contract(
      contractAddress,
      NFTCertificateContract.abi,
      signer
    );

    try {
      const transaction = await contract.mintCertificate(
        recipientAddress,
        studentName,
        courseName,
        cid
      );
      const receipt = await transaction.wait();
      
      const mintedTokenId = receipt.events[0].args.tokenId.toString();
      setMintedCertificate(true);
      setTokenId(mintedTokenId);
    } catch (error) {
      console.error(error);
    }
  };

  // Verify Certificate function
  const verifyCertificate = async () => {
    if (!verifyTokenId || !verifyAddress) {
      alert("Please provide both Token ID and Recipient Address.");
      return;
    }

    const provider = new Web3Provider(window.ethereum);
    const contract = new Contract(
      "0x52A6AA8458611Ee839A7851b713FB81CB957c799",  
      NFTCertificateContract.abi,
      provider
    );

    try {
      const certificate = await contract.getCertificateDetails(verifyTokenId);
      setCertificateDetails(certificate);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        {!isLoggedIn ? (
          <button onClick={login}>Login with MetaMask</button>
        ) : (
          <div>
            <h3>Account: {account}</h3>

            {/* Minting Section */}
            <h4>Mint Certificate</h4>
            <input
              type="text"
              placeholder="CID from Pinata"
              value={cid}
              onChange={(e) => setCid(e.target.value)}
            />
            <input
              type="text"
              placeholder="Recipient Address"
              value={recipientAddress}
              onChange={(e) => setRecipientAddress(e.target.value)}
            />
            <input
              type="text"
              placeholder="Student Name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Course Name"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
            />
            <button onClick={mintCertificate}>Mint Digital Certificate</button>
            {mintedCertificate && (
              <div>
                <h4>Certificate Minted!</h4>
                <p>Token ID: {tokenId}</p>
              </div>
            )}

            {/* Verification Section */}
            <h4>Verify Certificate</h4>
            <input
              type="text"
              placeholder="Enter Token ID"
              value={verifyTokenId}
              onChange={(e) => setVerifyTokenId(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter Recipient MetaMask Address"
              value={verifyAddress}
              onChange={(e) => setVerifyAddress(e.target.value)}
            />
            <button onClick={verifyCertificate}>Verify Certificate</button>

            {certificateDetails && (
              <div>
                <h4>Certificate Details:</h4>
                <p>Student Name: {certificateDetails[0]}</p>
                <p>Course Name: {certificateDetails[1]}</p>
                <p>Recipient Address: {certificateDetails[2]}</p>
                <p>CID: {certificateDetails[3]}</p>
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
};

export default App;
