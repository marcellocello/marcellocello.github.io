export interface HybridEncryptionResult {
  ciphertextBase64: string;
  ciphertextPreview: string;
  ivBase64: string;
  wrappedKeyBase64: string;
  wrappedKeyPreview: string;
  decryptedText: string;
  verified: boolean;
  algorithmSummary: string;
  payloadBytes: number;
  elapsedMs: number;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function formatPreview(b64: string, edge = 12): string {
  if (b64.length <= edge * 2 + 3) return b64;
  return `${b64.slice(0, edge)}...${b64.slice(-edge)}`;
}

let cachedKeyPairPromise: Promise<CryptoKeyPair> | null = null;

function getOrCreateRsaKeyPair(): Promise<CryptoKeyPair> {
  if (!cachedKeyPairPromise) {
    cachedKeyPairPromise = window.crypto.subtle.generateKey(
      {
        name: "RSA-OAEP",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true,
      ["wrapKey", "unwrapKey"],
    );
  }
  return cachedKeyPairPromise;
}

/**
 * Performs genuine hybrid encryption entirely client-side via Web Crypto API:
 * 1. Generate ephemeral AES-256-GCM content-encryption key.
 * 2. Encrypt UTF-8 plaintext with random 96-bit IV.
 * 3. Wrap AES key using server's RSA-OAEP-2048 public key.
 * 4. Unwrap AES key with private key & decrypt payload to confirm round-trip integrity.
 */
export async function runHybridEncryption(
  plaintext: string,
): Promise<HybridEncryptionResult> {
  if (typeof window === "undefined" || !window.crypto?.subtle) {
    throw new Error("Web Crypto API is unavailable in this browser context.");
  }

  const start = performance.now();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const encoded = encoder.encode(plaintext);

  const rsaPair = await getOrCreateRsaKeyPair();

  const aesKey = await window.crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"],
  );

  const iv = window.crypto.getRandomValues(new Uint8Array(12));

  const ciphertextBuffer = await window.crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aesKey,
    encoded,
  );

  const wrappedKeyBuffer = await window.crypto.subtle.wrapKey(
    "raw",
    aesKey,
    rsaPair.publicKey,
    { name: "RSA-OAEP" },
  );

  const unwrappedKey = await window.crypto.subtle.unwrapKey(
    "raw",
    wrappedKeyBuffer,
    rsaPair.privateKey,
    { name: "RSA-OAEP" },
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );

  const decryptedBuffer = await window.crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    unwrappedKey,
    ciphertextBuffer,
  );

  const decryptedText = decoder.decode(decryptedBuffer);
  const ciphertextBytes = new Uint8Array(ciphertextBuffer);
  const wrappedKeyBytes = new Uint8Array(wrappedKeyBuffer);
  const ciphertextBase64 = bytesToBase64(ciphertextBytes);
  const wrappedKeyBase64 = bytesToBase64(wrappedKeyBytes);
  const ivBase64 = bytesToBase64(iv);

  return {
    ciphertextBase64,
    ciphertextPreview: formatPreview(ciphertextBase64, 14),
    ivBase64,
    wrappedKeyBase64,
    wrappedKeyPreview: formatPreview(wrappedKeyBase64, 12),
    decryptedText,
    verified: decryptedText === plaintext,
    algorithmSummary: "AES-256-GCM + RSA-OAEP-2048 (SHA-256)",
    payloadBytes: ciphertextBytes.byteLength,
    elapsedMs: Math.max(1, Math.round(performance.now() - start)),
  };
}
