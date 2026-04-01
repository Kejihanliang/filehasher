/**
 * FileHasher - File Hash Calculator
 */

const fs = require('fs');
const crypto = require('crypto');

class FileHasher {
  static hash(filePath, algorithm = 'sha256') {
    const content = fs.readFileSync(filePath);
    return crypto.createHash(algorithm).update(content).digest('hex');
  }

  static verify(filePath, expectedHash, algorithm = 'sha256') {
    const hash = this.hash(filePath, algorithm);
    return hash === expectedHash;
  }
}

module.exports = { FileHasher };
