const fs = require('fs').promises;

Promise.all([
  fs.readFile('text.txt', 'utf8'),
  fs.readFile('text2.txt', 'utf8')
])
.then(([data1, data2]) => {
  console.log('File 1:', data1);
  console.log('File 2:', data2);
})
.catch(err => console.log('Error:', err.message));
