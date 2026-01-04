const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema({
  filename: String,
  hash: { type: String, index: true },
  blockchainTx: String,
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("File", FileSchema);
