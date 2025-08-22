const fs =require('fs').promises;
async function readFileExample() {
  try {
    const data = await fs.readFile('text.tex', 'utf8');
    console.log('File content:', data);
  } catch (err) {
    console.error('Error reading file:', err);
  }
}

readFileExample();
