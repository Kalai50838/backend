const fs = require('fs').promises;

async function writeFileExample() {
  try {
    await fs.writeFile('text.txt',  'utf8');

    console.log('Files created successfully');
    
  } catch (err) {
    console.error('Error writing files:', err);
  }
}

writeFileExample();