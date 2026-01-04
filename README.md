# 🔐 Hash Docs to Blockchain
**File Authenticity Proof using Polygon Blockchain (Amoy Testnet)**

---

## About This Project

This project is a **Hash Docs to Blockchain** that proves:

* A file hash can be stored on the blockchain and verified again at any time to ensure the file’s authenticity.
* The application **does NOT store files on the blockchain**. Instead, it stores a **SHA-256 hash** as a proof of integrity.

This project was built as:

* A **Proof of Concept (PoC)**
* A **Web3 learning project**
* A **real-world blockchain use case** for document verification

---

## Project Goals

This project aims to:

* Prove that blockchain can be used for document verification
* Show that a hash is a **unique identity** of a file
* Educate that **blockchain is not for storing files**
* Provide an end-to-end demo:

  * Upload a file
  * Generate a hash
  * Store the hash on blockchain
  * Verify the file later

---

## Problem Being Solved

### Real-World Problems

* Digital files (PDFs, images, certificates, diplomas) can be easily modified
* There is no simple way to prove a file has not been changed
* Traditional databases can be altered by administrators
* Document verification is often manual and prone to forgery

### Solution Provided by This Project

* Files are hashed using **SHA-256**
* Hashes are stored on the blockchain (immutable)
* If **even 1 byte** of the file changes → the hash changes → **INVALID**
* Blockchain acts as a **single source of truth**

---

## 🧠 How the System Works (High Level)

```
Upload File
   ↓
Generate SHA-256 Hash
   ↓
Store Hash on Blockchain (Polygon Amoy)
   ↓
Save Metadata to MongoDB
   ↓
Verify File by Re-hashing & Comparing
```

## 🛠️ Tech Stack

### 🔹 Backend

* Node.js
* Express.js
* Multer (file upload)
* Crypto (SHA-256 hashing)
* ethers.js
* MongoDB Atlas
* Polygon Amoy Testnet

### 🔹 Frontend

* React.js (Vite)
* Fetch API
* CSS 

### 🔹 Blockchain

* Solidity Smart Contract
* Polygon Amoy Testnet
* PolygonScan Explorer

---

## How to Run the Project (Step by Step)

### Clone the Repository

```bash
git clone https://github.com/USERNAME/hash-to-blockchain.git
cd hash-to-blockchain
```

---

### Install Node.js

Make sure Node.js version **18 or higher** is installed:

```bash
node -v
```

If not installed, download from:
 [https://nodejs.org](https://nodejs.org)

---

### Install Backend Dependencies

```bash
npm install
```

Main dependencies:

* express
* multer
* mongoose
* ethers
* dotenv

---

### Setup MongoDB Atlas

1. Create an account: [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a **Free Cluster**
3. Add IP Address (Network Access)

   * For testing: `0.0.0.0/0`
4. Create a database named:

```
filehash_demo
```

---

### Create `.env` File

In the project root:

```
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/filehash_demo
RPC_URL=https://rpc-amoy.polygon.technology
PRIVATE_KEY=YOUR_TESTNET_WALLET_PRIVATE_KEY
CONTRACT_ADDRESS=SMART_CONTRACT_ADDRESS
```

**Use a testnet wallet only. NEVER use a production wallet.**

---

### Run Backend Server

```bash
node backend/server.js
```

If successful:

* Server runs at: `http://localhost:3000`
* MongoDB connected

---

### Run Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## Smart Contract Deployment (Polygon Amoy)

This project uses a Solidity smart contract to store file hashes on-chain. Below is the **complete deployment guide** using **Hardhat**.

---

### Prerequisites

Make sure you have:

* Node.js v18+
* Testnet wallet (MetaMask)
* Polygon Amoy testnet funds (MATIC)

You can get test MATIC from the Polygon Faucet. 
https://faucet.polygon.technology/

---

### Install Hardhat

From the project root (or a dedicated `blockchain/` folder):

```bash
npm install --save-dev hardhat
```


### Install Required Dependencies

```bash
npm install --save-dev @nomicfoundation/hardhat-toolbox
npm install dotenv
```

---

### Deploy to Polygon Amoy

```bash
npx hardhat run scripts/deploy.js --network polygonAmoy
```

Output example:

```
Contract deployed to: 0x1234...abcd
```

Copy this address and put it into your `.env` file:

```
CONTRACT_ADDRESS=0x1234...abcd
```

---

### Verify Contract on PolygonScan (Optional)

Install verifier:

```bash
npm install --save-dev @nomicfoundation/hardhat-verify
```

```js
etherscan: {
  apiKey: process.env.POLYGONSCAN_API_KEY
}
```

Verify:

```bash
npx hardhat verify --network polygonAmoy CONTRACT_ADDRESS
```

---

## How to Use the Application

### Upload & Store Hash

1. Select a file
2. Click **Upload & Save**
3. Hash is stored in:

   * Blockchain (Polygon Amoy)
   * MongoDB
4. PolygonScan transaction link will appear

### Verify a File

1. Upload the same file again
2. Click **Verify File**
3. Result:

   * **VALID** → hash exists on blockchain
   * **INVALID** → hash does not match

---

## Blockchain Transparency

Every uploaded hash can be publicly verified at:

```
https://amoy.polygonscan.com/tx/<TX_HASH>
```

This proves:

* Data is truly stored on the blockchain
* Data cannot be manipulated

---

## Important Notes

* This project is for **education and demo purposes only**
* Do NOT use production private keys
* Do NOT upload sensitive files

---

## Future Improvements

* Authentication & role-based access
* Diploma / certificate verification system
* NFT-based document ownership
* IPFS integration
* Smart contract optimization

---

 
