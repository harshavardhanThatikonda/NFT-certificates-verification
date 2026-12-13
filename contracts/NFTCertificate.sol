// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NFTCertificate is ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter = 1; // Start from 1

    // Mapping to store certificate data
    mapping(uint256 => string) public certificateData;

    constructor() ERC721("NFTCertificate", "NFTC") Ownable(msg.sender) {} // Fix: Pass msg.sender to Ownable

    function issueCertificate(address recipient, string memory tokenURI, string memory details) public onlyOwner returns (uint256) {
    uint256 tokenId = _tokenIdCounter;
    _safeMint(recipient, tokenId);
    _setTokenURI(tokenId, tokenURI);
    certificateData[tokenId] = details;
    _tokenIdCounter++;
    return tokenId;
}


    function getCertificateDetails(uint256 tokenId) public view returns (string memory) {
        return certificateData[tokenId];
    }
}
