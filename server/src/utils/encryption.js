const crypto =require("crypto");

const ALGO = "aes-256-gcm";
const ENC_KEY = process.env.VAULT_ENC_KEY; // MUST be 32 chars exactly

if (!ENC_KEY || ENC_KEY.length !== 32) {
  throw new Error("❌ VAULT_ENC_KEY must be exactly 32 characters long.");
}

function encrypt(text) {
  if (!text) return null;

  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGO, Buffer.from(ENC_KEY), iv);

  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  const tag = cipher.getAuthTag();

  return {
    iv: iv.toString("hex"),
    tag: tag.toString("hex"),
    content: encrypted,
  };
}

function decrypt(enc) {
  if (!enc) return null;

  const decipher = crypto.createDecipheriv(
    ALGO,
    Buffer.from(ENC_KEY),
    Buffer.from(enc.iv, "hex")
  );

  decipher.setAuthTag(Buffer.from(enc.tag, "hex"));

  let decrypted = decipher.update(enc.content, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
}

module.exports = { encrypt, decrypt };
