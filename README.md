# Gefühlstagebuch · Känslodagbok · Feelings journal

A private feelings journal built on the [Gefühlsrad](https://github.com/cafewarm/feelings) emotion wheel (SV/EN/DE).

**Privacy by design**
- All entries stay on the device, in IndexedDB, encrypted with AES‑256‑GCM.
- The key is derived from your password with PBKDF2‑SHA‑256 (600 000 iterations); it is non‑extractable and only kept in memory while unlocked.
- Optional unlock with Face ID / Touch ID via the WebAuthn PRF extension; a one‑time recovery code is the only fallback.
- No network: a Content‑Security‑Policy forbids every outgoing connection; fonts are bundled.
- Auto‑lock, privacy cover in the app switcher, encrypted backup file, “delete everything”.

Add it to your Home Screen — otherwise Safari may clear site data after 7 days without a visit.

Code: MIT · Wheel content: CC BY 4.0 (see LICENSE-CONTENT.md)
