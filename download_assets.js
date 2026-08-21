/**
 * Standalone Node.js Asset Downloader for Dilim Ogakwu Portfolio
 * Run with: node download_assets.js
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://dilimogakwu.netlify.app';

const mediaList = [
  { file: 'IMG_0276.jpg', dir: 'assets/images' },
  { file: '20231230_221952.jpg', dir: 'assets/images' },
  { file: 'Y2k 4.jpg', dir: 'assets/images' },
  { file: 'CDJ scene.png', dir: 'assets/images' },
  { file: 'Bet9ja Top 10.jpg', dir: 'assets/images' },
  { file: 'Trace Live Ruger.jpg', dir: 'assets/images' },
  { file: '9ine 9ine.jpg', dir: 'assets/images' },
  { file: 'Vamos1.jpg', dir: 'assets/images' },
  { file: 'Fittrack Ad V2.mp4', dir: 'assets/videos' },
  { file: 'DJ scene13mb.mp4', dir: 'assets/videos' },
  { file: 'Phone Spread 1080 by 1350.mp4', dir: 'assets/videos' },
  { file: 'Adventure Time 12fps.mp4', dir: 'assets/videos' },
  { file: "Lord's achievers.mp4", dir: 'assets/videos' },
  { file: 'LoadingLowQual.mp4', dir: 'assets/videos' },
  { file: 'Stormtrooper and Qbert.mp4', dir: 'assets/videos' },
  { file: 'Ghost Bunny.mp4', dir: 'assets/videos' },
  { file: 'Fireboy 34.mp4', dir: 'assets/videos' },
  { file: 'Event Signboard Teaser.mp4', dir: 'assets/videos' },
  { file: 'Glenfiddich.mp4', dir: 'assets/videos' },
  { file: 'Stages of Contruction infographic - Nestoil.mp4', dir: 'assets/videos' },
  { file: 'Trace Live with Johnny Drille.mp4', dir: 'assets/videos' },
  { file: 'These Days Visualizer.mp4', dir: 'assets/videos' }
];

async function downloadFile(item) {
  const targetDir = path.join(__dirname, item.dir);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const destPath = path.join(targetDir, item.file);
  const encodedUrl = `${BASE_URL}/${encodeURIComponent(item.file)}`;

  return new Promise((resolve, reject) => {
    const fileStream = fs.createWriteStream(destPath);
    https.get(encodedUrl, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed with status code: ${response.statusCode}`));
        return;
      }
      response.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`✓ Downloaded: ${item.file}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(destPath, () => {});
      console.error(`✗ Error downloading ${item.file}:`, err.message);
      reject(err);
    });
  });
}

async function run() {
  console.log(`Starting download of ${mediaList.length} portfolio assets...`);
  for (const item of mediaList) {
    try {
      await downloadFile(item);
    } catch (e) {
      console.error(`Error downloading ${item.file}`);
    }
  }
  console.log('Finished downloading assets!');
}

run();
