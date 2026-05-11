const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const fileName = process.argv[2];

if (!fileName) {
  console.error('Please provide a filename (e.g., node scripts/convert_image.js cbt_app.png)');
  process.exit(1);
}

const inputPath = path.join(__dirname, '..', 'public', 'images', fileName);
const ext = path.extname(fileName);
const baseName = path.basename(fileName, ext);
const outputPath = path.join(__dirname, '..', 'public', 'images', `${baseName}.webp`);

async function convert() {
  console.log(`Converting ${inputPath} to webp...`);
  try {
    await sharp(inputPath)
      .webp({ quality: 80, effort: 6 })
      .toFile(outputPath);
    console.log(`Successfully converted to ${outputPath}`);
    fs.unlinkSync(inputPath);
    console.log(`Deleted original file ${inputPath}`);
  } catch (error) {
    console.error('Error:', error);
  }
}

convert();
