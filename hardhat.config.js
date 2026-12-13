require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.28",
  networks: {
    polygon_amoy: {
      url: process.env.ALCHEMY_RPC_URL, 
      accounts: [process.env.PRIVATE_KEY], 
    },
  },
};
