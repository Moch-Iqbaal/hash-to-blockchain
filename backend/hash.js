const fs = require('fs');
const crypto = require('crypto')

function hashFile(filePath){
    const fileBuffer = fs.readFileSync(filePath);

    const hashSum = crypto.createHash('sha256');
    hashSum.update(fileBuffer);

    return hashSum.digest('hex');
}

module.exports = hashFile;