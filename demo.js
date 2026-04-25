const fs = require('fs');

// isi pesan
const message = "Saya sedang belajar Node.js dan file system!";

// menulis file
fs.writeFile('message.txt', message, (err) => {
  if (err) {
    console.error("Terjadi error:", err);
  } else {
    console.log("File berhasil dibuat!");
  }
});