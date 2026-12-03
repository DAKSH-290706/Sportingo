const { exec } = require('child_process');

const TARGET_URL = 'http://localhost:3000';

// Wait 1.5 seconds for Express API server & static website host to be listening
setTimeout(() => {
  console.log(`\n🌐 Opening Sportingo in Google Chrome (${TARGET_URL})...\n`);

  // Primary: Direct 64-bit Chrome path on Windows
  const chromePath = '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"';
  const cmd = `start "" ${chromePath} ${TARGET_URL}`;

  exec(cmd, (err) => {
    if (err) {
      // Fallback 1: Windows 'start chrome'
      exec(`start chrome ${TARGET_URL}`, (err2) => {
        if (err2) {
          // Fallback 2: Default browser
          exec(`start ${TARGET_URL}`);
        }
      });
    }
  });
}, 1500);
