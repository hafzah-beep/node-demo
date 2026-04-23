const fs = require('fs');
const path = require('path');

const content = "Halo, ini adalah file pertama saya menggunakan Node.js.\nSaya sedang belajar menulis file dengan modul fs.";

const filePath = path.join(__dirname, 'message.txt');

fs.writeFile(filePath, content, (err) => {
  if (err) {
    console.error('Terjadi kesalahan saat membuat file:', err);
    return;
  }

  console.log('File message.txt berhasil dibuat di folder project.');
});