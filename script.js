import { init } from "https://miniapps.farcaster.xyz/sdk.js";

const app = await init();

const messageEl = document.getElementById("message");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", async () => {
  try {
    const user = await app.user.getInfo();
    messageEl.textContent = `👋 Bonjour, ${user.username} !`;
    loginBtn.style.display = "none";
  } catch (err) {
    console.error(err);
    messageEl.textContent = "Erreur de connexion.";
  }
});
