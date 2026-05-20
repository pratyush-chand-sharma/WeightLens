const http = require('http');

http.get('http://127.0.0.1:8081/node_modules/expo-router/entry.bundle?platform=web', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log('HTTP STATUS:', res.statusCode, '\nBODY:', data));
}).on('error', err => console.log('NETWORK ERROR:', err.message));
