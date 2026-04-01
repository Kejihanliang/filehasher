#!/usr/bin/env node

const { FileHasher } = require('../src/index.js');
const fs = require('fs');

const file = process.argv[2];
const algo = process.argv[3] || 'sha256';

if (!file) {
  console.log('Usage: filehasher <file> [algorithm]');
  process.exit(1);
}

console.log(`\n🔐 ${algo.toUpperCase()} Hash:\n`);
console.log(FileHasher.hash(file, algo));
console.log();
