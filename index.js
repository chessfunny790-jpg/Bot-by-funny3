
const startTime = Date.now();

function getMenu() {
  return `
╭───「 🤖 FUNNY BOT 」
│
│ 👑 Owner: FUNNY STORE
│ ⚡ Status: Online
│
├───「 MAIN 」
│ .menu
│ .ping
│ .runtime
│ .owner
│
├───「 CONVERT 」
│ .sticker
│ .toimg
│ .tomp3
│
├───「 AI 」
│ .chatai
│
├───「 GAME 」
│ .kuis
│ .tebakgambar
│ .chess
│
╰───「 FUNNY STORE 」
`;
}

function handleCommand(command) {
  switch (command.toLowerCase()) {
    case ".menu":
      return getMenu();
    case ".ping":
      return "Pong! 🏓 FUNNY BOT aktif!";
    case ".runtime":
      return `Runtime: ${Math.floor((Date.now() - startTime) / 1000)} detik`;
    case ".owner":
      return "Owner: FUNNY STORE 👑";
    default:
      return "Perintah tidak ditemukan. Ketik .menu";
  }
}

console.log("FUNNY BOT starter berhasil dimuat!");
console.log(handleCommand(".menu"));
