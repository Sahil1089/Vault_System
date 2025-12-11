// client-side helper using libsodium-wrappers
import sodium from "libsodium-wrappers";

export async function deriveKey(password, saltBase64) {
  await sodium.ready;
   const salt = sodium.from_base64(saltBase64, sodium.base64_variants.ORIGINAL);
  const key = sodium.crypto_pwhash(
    32,
    password,
    salt,
    sodium.crypto_pwhash_OPSLIMIT_INTERACTIVE,
    sodium.crypto_pwhash_MEMLIMIT_INTERACTIVE,
    sodium.crypto_pwhash_ALG_DEFAULT
  );

 
  return sodium.to_base64(key, sodium.base64_variants.ORIGINAL);
}

export async function encryptBlob(keyBase64, plaintextObj) {
  await sodium.ready;
  const key = sodium.from_base64(keyBase64, sodium.base64_variants.ORIGINAL);
  const nonce = sodium.randombytes_buf(sodium.crypto_secretbox_NONCEBYTES);
  const msg = new TextEncoder().encode(JSON.stringify(plaintextObj));
  const cipher = sodium.crypto_secretbox_easy(msg, nonce, key);
  return {
    ciphertext: sodium.to_base64(cipher, sodium.base64_variants.ORIGINAL),
    nonce: sodium.to_base64(nonce, sodium.base64_variants.ORIGINAL),
  };
}

export async function decryptBlob(keyBase64, ciphertextBase64, nonceBase64) {
  await sodium.ready;
  const key = sodium.from_base64(keyBase64, sodium.base64_variants.ORIGINAL);
  const cipher = sodium.from_base64(ciphertextBase64, sodium.base64_variants.ORIGINAL);
  const nonce = sodium.from_base64(nonceBase64, sodium.base64_variants.ORIGINAL);
  const msg = sodium.crypto_secretbox_open_easy(cipher, nonce, key);
  if (!msg) throw new Error("decryption failed");
  return JSON.parse(new TextDecoder().decode(msg));
}
