const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const imagesDir = path.join(__dirname, 'public', 'images');

async function convertImages() {
  const files = fs.readdirSync(imagesDir);

  for (const file of files) {
    if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
      const filePath = path.join(imagesDir, file);
      const ext = path.extname(file);
      const baseName = path.basename(file, ext);
      const outputFilePath = path.join(imagesDir, `${baseName}.webp`);

      console.log(`Converting ${file} to webp...`);
      try {
        await sharp(filePath)
          .webp({ quality: 80, effort: 6 })
          .toFile(outputFilePath);
        
        console.log(`Successfully converted ${file} to ${baseName}.webp`);
        fs.unlinkSync(filePath);
        console.log(`Deleted original file ${file}`);
      } catch (error) {
        console.error(`Error converting ${file}:`, error);
      }
    }
  }
}

convertImages();
