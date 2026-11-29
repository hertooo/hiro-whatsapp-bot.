
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@whiskeysockets/baileys");
const P = require("pino");

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state,
    logger: P({ level: "silent" })
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, lastDisconnect }) => {
    if (connection === "open") console.log("HIRO BOT AKTIF!");
    if (connection === "close") {
      startBot();
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const from = msg.key.remoteJid;
    const body =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text || "";

    if (body === ".menu") {
      await sock.sendMessage(from, {
        text: "🤖 HIRO BOT\n\n.brat\n.sticker\n.sa\n.ping\n.ai"
      });
    }

    if (body === ".ping") {
      await sock.sendMessage(from, { text: "Pong! HIRO BOT aktif 🔥" });
    }
  });
}

startBot().catch(console.error);
