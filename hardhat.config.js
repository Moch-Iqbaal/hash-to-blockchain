require("@nomiclabs/hardhat-ethers");

module.exports = { 
  solidity: "0.8.20",
  networks: {
    amoy: {
      url: "https://rpc-amoy.polygon.technology",
      accounts: ["ebe19b192523ef6c16ec9b4af3fda240bd4666dbe44bdaa5c92050bdbc05ed94"],
      gasPrice: 30000000000 // 30 Gwei untuk gas price   
    }
  }
}