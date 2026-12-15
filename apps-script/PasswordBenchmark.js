/**
 * ORDERGY dummy password test. Temporary, standalone Apps Script file.
 * Run ordergyPasswordDummyBenchmark manually in the Apps Script editor.
 * No deployment, account data, real password, storage or email is used.
 * Adds only uniquely prefixed helpers. Does not replace active auth code.
 * Full-work-factor timings measure dummy derivation only, not registration.
 * Hard-coded test inputs and expected hashes are public dummy data.
 * Expected hashes generated independently with Python hashlib.pbkdf2_hmac.
 */

function ogDummy20261122AuthBytes_(text) {
  return Utilities.newBlob(String(text)).getBytes()
    .map(x => (x + 256) % 256);
}

function ogDummy20261122AuthHex_(bytes) {
  return bytes.map(
    b => ("0" + ((b + 256) % 256).toString(16)).slice(-2)
  ).join("");
}

function ogDummy20261122AuthHexBytes_(hex) {
  const result = [];

  for (let i = 0; i < hex.length; i += 2) {
    result.push(parseInt(hex.substr(i, 2), 16));
  }

  return result;
}

function ogDummy20261122AuthHmac_(keyBytes, messageBytes) {
  let key = keyBytes.slice();

  if (key.length > 64) {
    key = Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256,
      key
    ).map(x => (x + 256) % 256);
  }

  while (key.length < 64) {
    key.push(0);
  }

  const inner = key.map(x => x ^ 0x36);
  const outer = key.map(x => x ^ 0x5c);

  const innerHash = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    inner.concat(messageBytes)
  ).map(x => (x + 256) % 256);

  return Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    outer.concat(innerHash)
  ).map(x => (x + 256) % 256);
}

// Pure JavaScript SHA-256 / PBKDF2-HMAC-SHA256. No Apps Script service call inside the loop.
const ogDummy20261122AUTH_SHA256_K_ = new Int32Array([
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
]);
const ogDummy20261122AUTH_SHA256_INIT_ = new Int32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);

// Process one 16-word block: reads state s (8 words), writes the new state into out. w is a scratch Int32Array(64).
function ogDummy20261122AuthSha256Block_(s, blk, w, out) {
  const K = ogDummy20261122AUTH_SHA256_K_;
  for (let i = 0; i < 16; i++) w[i] = blk[i];
  for (let i = 16; i < 64; i++) {
    const a = w[i - 15], b = w[i - 2];
    const s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3);
    const s1 = ((b >>> 17) | (b << 15)) ^ ((b >>> 19) | (b << 13)) ^ (b >>> 10);
    w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
  }
  let a = s[0], b = s[1], c = s[2], d = s[3], e = s[4], f = s[5], g = s[6], h = s[7];
  for (let i = 0; i < 64; i++) {
    const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
    const ch = (e & f) ^ (~e & g);
    const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
    const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
    const maj = (a & b) ^ (a & c) ^ (b & c);
    const t2 = (S0 + maj) | 0;
    h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
  }
  out[0] = (s[0] + a) | 0; out[1] = (s[1] + b) | 0; out[2] = (s[2] + c) | 0; out[3] = (s[3] + d) | 0;
  out[4] = (s[4] + e) | 0; out[5] = (s[5] + f) | 0; out[6] = (s[6] + g) | 0; out[7] = (s[7] + h) | 0;
}

// SHA-256 of a byte array (values 0..255), continuing from state `start` after `prefixLen` bytes already hashed.
function ogDummy20261122AuthSha256Bytes_(bytes, start, prefixLen) {
  const total = bytes.length;
  const padded = ((total + 9 + 63) >> 6) << 6;
  const buf = new Uint8Array(padded);
  for (let i = 0; i < total; i++) buf[i] = bytes[i];
  buf[total] = 0x80;
  const bits = (prefixLen + total) * 8;
  buf[padded - 4] = (bits >>> 24) & 255; buf[padded - 3] = (bits >>> 16) & 255;
  buf[padded - 2] = (bits >>> 8) & 255; buf[padded - 1] = bits & 255;
  let s = new Int32Array(start), o = new Int32Array(8);
  const w = new Int32Array(64), blk = new Int32Array(16);
  for (let p = 0; p < padded; p += 64) {
    for (let i = 0; i < 16; i++) blk[i] = (buf[p + 4 * i] << 24) | (buf[p + 4 * i + 1] << 16) | (buf[p + 4 * i + 2] << 8) | buf[p + 4 * i + 3];
    ogDummy20261122AuthSha256Block_(s, blk, w, o);
    s = new Int32Array(o);
  }
  return s;
}

function ogDummy20261122AuthWordsToBytes_(words) {
  const out = [];
  for (let i = 0; i < words.length; i++) out.push((words[i] >>> 24) & 255, (words[i] >>> 16) & 255, (words[i] >>> 8) & 255, words[i] & 255);
  return out;
}

function ogDummy20261122AuthPBKDF2_(password, salt, iterations) {
  // Standard PBKDF2-HMAC-SHA256: same output as before, so stored hashes still verify.
  // Pure JavaScript with the HMAC pad states computed once, so each round is two
  // SHA-256 block compressions and no Apps Script service call.
  let key = ogDummy20261122AuthBytes_(password);
  if (key.length > 64) key = ogDummy20261122AuthWordsToBytes_(ogDummy20261122AuthSha256Bytes_(key, ogDummy20261122AUTH_SHA256_INIT_, 0));
  const ipad = new Int32Array(16), opad = new Int32Array(16);
  for (let i = 0; i < 16; i++) {
    let iw = 0, ow = 0;
    for (let j = 0; j < 4; j++) {
      const kb = 4 * i + j < key.length ? key[4 * i + j] : 0;
      iw = (iw << 8) | (kb ^ 0x36);
      ow = (ow << 8) | (kb ^ 0x5c);
    }
    ipad[i] = iw; opad[i] = ow;
  }
  const w = new Int32Array(64);
  const ipadState = new Int32Array(8), opadState = new Int32Array(8);
  ogDummy20261122AuthSha256Block_(ogDummy20261122AUTH_SHA256_INIT_, ipad, w, ipadState);
  ogDummy20261122AuthSha256Block_(ogDummy20261122AUTH_SHA256_INIT_, opad, w, opadState);

  const msg = ogDummy20261122AuthHexBytes_(salt).concat([0, 0, 0, 1]);
  const inner0 = ogDummy20261122AuthSha256Bytes_(msg, ipadState, 64);
  let u = ogDummy20261122AuthSha256Bytes_(ogDummy20261122AuthWordsToBytes_(inner0), opadState, 64);
  const result = new Int32Array(u);

  const blk = new Int32Array(16), tmp = new Int32Array(8), tmp2 = new Int32Array(8);
  blk[8] = 0x80000000 | 0; blk[15] = 768;
  for (let n = 1; n < iterations; n++) {
    for (let i = 0; i < 8; i++) blk[i] = u[i];
    ogDummy20261122AuthSha256Block_(ipadState, blk, w, tmp);
    for (let i = 0; i < 8; i++) blk[i] = tmp[i];
    ogDummy20261122AuthSha256Block_(opadState, blk, w, tmp2);
    for (let i = 0; i < 8; i++) { u[i] = tmp2[i]; result[i] ^= tmp2[i]; }
  }
  return ogDummy20261122AuthHex_(ogDummy20261122AuthWordsToBytes_(result).map(x => (x > 127 ? x - 256 : x)));
}


function ogDummy20261122Legacy_(password, salt, iterations) {
  const key = ogDummy20261122AuthBytes_(password);
  const saltBytes = ogDummy20261122AuthHexBytes_(salt);

  const block = saltBytes.concat([0, 0, 0, 1]);

  let u = ogDummy20261122AuthHmac_(key, block);
  const result = u.slice();

  for (let i = 1; i < iterations; i++) {
    u = ogDummy20261122AuthHmac_(key, u);

    for (let j = 0; j < result.length; j++) {
      result[j] ^= u[j];
    }
  }

  return ogDummy20261122AuthHex_(result);
}



function ordergyPasswordDummyBenchmark() {
  adminGuard_();
  const runStart = Date.now();
  let count = 0;
  function record(id, ok, ms, legacyMs) {
    const row = {test: id, pass: !!ok, ms: ms};
    if (legacyMs !== undefined) row.legacyMs = legacyMs;
    console.log(JSON.stringify(row));
    if (!ok) throw new Error("Dummy password test failed. Stop; keep active auth code unchanged.");
    count++;
  }
  // Low-round comparisons exercise the original Utilities digest overloads
  // and actual platform UTF-8 bytes, including key/salt padding boundaries.
  const lowCases = [
    ["lowAscii", "DummyPassword123", "00ff80", 3],
    ["lowArabic", "تجربةكلمةمرور123", "00ff80", 3],
    ["lowEmoji", "Dummy🔑123", "00ff80", 3],
    ["lowLongArabic", "ع".repeat(100) + "123", ogDummy20261122Salt_(), 3],
    ["lowEmpty", "", "", 1],
    ["lowKey64", "a".repeat(64), "aa".repeat(52), 2],
    ["lowKey65", "a".repeat(65), "aa".repeat(60), 2]
  ];
  for (let i = 0; i < lowCases.length; i++) {
    const c = lowCases[i];
    let ok = false, ms = 0, legacyMs = 0;
    try {
      let start = Date.now();
      const a = ogDummy20261122Legacy_(c[1], c[2], c[3]);
      legacyMs = Date.now() - start;
      start = Date.now();
      const b = ogDummy20261122AuthPBKDF2_(c[1], c[2], c[3]);
      ms = Date.now() - start;
      ok = a === b && /^[a-f0-9]{64}$/.test(b);
    } catch (_) { ok = false; }
    record(c[0], ok, ms, legacyMs);
  }
  const vectors = [
  {
    "id": "ascii120k",
    "password": "DummyPassword123",
    "salt": "31323334353637382d313233342d313233342d313233342d31323334353637383961626361626364656630312d323334352d363738392d616263642d656630313233343536373839",
    "iterations": 120000,
    "expected": "849fc2ce0bedf1f7fbc8b99471260dd078517540671e56b30656f5033def3bbb"
  },
  {
    "id": "arabic120k",
    "password": "تجربةكلمةمرور123",
    "salt": "31323334353637382d313233342d313233342d313233342d31323334353637383961626361626364656630312d323334352d363738392d616263642d656630313233343536373839",
    "iterations": 120000,
    "expected": "6686138f312a5d23eab61e6ada9d73d825a6a9c040644f5229c432a73cb0903f"
  },
  {
    "id": "emoji120k",
    "password": "Dummy🔑Password123",
    "salt": "31323334353637382d313233342d313233342d313233342d31323334353637383961626361626364656630312d323334352d363738392d616263642d656630313233343536373839",
    "iterations": 120000,
    "expected": "2ec6a6b95baa1c41ad60e3e1d3b30e7a94fe5f0a3f3b89bb63224f86708eca32"
  },
  {
    "id": "longArabic120k",
    "password": "عععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععععع123",
    "salt": "31323334353637382d313233342d313233342d313233342d31323334353637383961626361626364656630312d323334352d363738392d616263642d656630313233343536373839",
    "iterations": 120000,
    "expected": "a8ae27d47b5a247d726cab301199a10a738ed4e47e2c6d021a736d59d6e325de"
  },
  {
    "id": "demo1000",
    "password": "DummyDemo123",
    "salt": "31323334353637382d313233342d313233342d313233342d31323334353637383961626361626364656630312d323334352d363738392d616263642d656630313233343536373839",
    "iterations": 1000,
    "expected": "0cf42ce9940981d790ff199f3b29858317721470fd9a4b712a44b91f7d0fabdf"
  }
];
  for (let i = 0; i < vectors.length; i++) {
    const v = vectors[i];
    let ok = false;
    const start = Date.now();
    try {
      ok = ogDummy20261122AuthPBKDF2_(v.password, v.salt, v.iterations) === v.expected;
    } catch (_) { ok = false; }
    record(v.id, ok, Date.now() - start);
  }
  const summary = {pass: true, tests: count, ms: Date.now() - runStart};
  console.log(JSON.stringify(summary));
  return summary;
}
function ogDummy20261122Salt_() { return "31323334353637382d313233342d313233342d313233342d31323334353637383961626361626364656630312d323334352d363738392d616263642d656630313233343536373839"; }
