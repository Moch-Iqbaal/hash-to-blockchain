require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const upload = require("./upload");
const hashFile = require("./hash");
const connectDB = require("./database");
const File = require("./FileModel");
const { sendHashToBlockchain } = require("./blockchain");
const { getHashFromBlockchain } = require("./blockchain");

const app = express();
const PORT = 3000;

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET","POST"]
}));

app.use(express.json());

connectDB(); 

app.get("/", (req, res) => {
  res.send("SERVER HIDUP");
}); 

app.post("/verify", upload.single("file"), async (req, res) => {
  try {
    const filePath = path.join(__dirname, "..", "uploads", req.file.filename);
    const hash = hashFile(filePath);

    const blockchainHashes = await getHashFromBlockchain();

    const isValid = blockchainHashes.includes(hash);

    const fileData = await File.findOne({ hash });

    res.json({
      filename: req.file.filename,
      sha256: hash,
      result: isValid ? "VALID" : "TIDAK VALID",
      blockchainTx: fileData ? fileData.blockchainTx : null
      
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const filePath = path.join(__dirname,"..","uploads",req.file.filename);

    const sha256 = hashFile(filePath);
    const existingFile = await File.findOne({ hash: sha256 });

    if (existingFile) {
      return res.json({
        message: "File sudah pernah di-upload (hash sama)",
        filename: existingFile.filename,
        sha256: sha256,
        blockchainTx: existingFile.blockchainTx || "SUDAH ADA",
        status: "DUPLICATE"
      });
    }

    const txHash = await sendHashToBlockchain(sha256);

    const newFile = new File({
      filename: req.file.filename,
      hash: sha256,
      blockchainTx: txHash,
      exploreUrl: `https://amoypolygonscan.com/tx/${txHash}`
    });

    await newFile.save();

    res.json({
      message: "File berhasil disimpan & hash dicatat di blockchain",
      filename: req.file.filename,
      sha256: sha256,
      blockchainTx: txHash,
      status: "NEW"
    });

  } catch (error) {
    console.error("ERROR UPLOAD:", error);

    res.status(500).json({
      message: "Terjadi kesalahan saat upload file",
      error: error.message
    });
  }
});
 
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
