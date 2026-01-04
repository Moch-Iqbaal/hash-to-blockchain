const { ethers } = require("ethers");

const RPC_URL = process.env.RPC_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

const ABI = [
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "index",
          "type": "uint256"
        }
      ],
      "name": "getHash",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "hashes",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_hash",
          "type": "string"
        }
      ],
      "name": "storeHash",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ];

  const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
  const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

  async function sendHashToBlockchain(hash) { 

      const tx = await contract.storeHash(hash, {
        gasLimit: 200000,
        gasPrice: ethers.utils.parseUnits('30', 'gwei')
      });
      await tx.wait();
      return tx.hash;filename

  }
  async function getHashFromBlockchain() {
    const hashes = [];
    let index = 0;

    while (true) { 
      try{
        const hash = await contract.getHash(index);
        hashes.push(hash);
        index++;
      } catch (err) { 
        break; 
      }
    }
    return hashes;
  }

module.exports = {getHashFromBlockchain, sendHashToBlockchain };