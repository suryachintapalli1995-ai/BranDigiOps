import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/** @param {string} email */
export function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

/** @param {string} email */
export function emailDomain(email) {
  const parts = normalizeEmail(email).split("@");
  return parts.length === 2 && parts[1] ? parts[1] : "";
}

/** @param {string} password @param {string} confirm */
export function passwordError(password, confirm) {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (password !== confirm) return "Passwords do not match. Please re-enter.";
  return "";
}

/**
 * @typedef {{ email: string, website: string, salt: string, hash: string, face?: boolean, faceAsk?: boolean, profile?: boolean }} User
 * @typedef {{ email: string, website: string, mode: "signup" | "reset" }} Pending
 * @typedef {{ users: User[], pending?: Pending, session?: string }} Store
 */

/** @returns {Store} */
export function emptyStore() {
  return { users: [] };
}

/** @param {string} raw */
export function parseStore(raw) {
  try {
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.users)) return emptyStore();
    const users = data.users
      .filter((user) => user && typeof user.email === "string" && typeof user.salt === "string" && typeof user.hash === "string")
      .map((user) => ({
        email: user.email,
        website: typeof user.website === "string" ? user.website : "",
        salt: user.salt,
        hash: user.hash,
        ...(user.face === true ? { face: true } : {}),
        ...(user.faceAsk === false ? { faceAsk: false } : {}),
        ...(user.profile === true ? { profile: true } : {}),
      }));
    const pending =
      data.pending &&
      typeof data.pending.email === "string" &&
      (data.pending.mode === "signup" || data.pending.mode === "reset")
        ? { email: data.pending.email, website: String(data.pending.website ?? ""), mode: data.pending.mode }
        : undefined;
    const session = typeof data.session === "string" ? data.session : undefined;
    return { users, pending, session };
  } catch {
    return emptyStore();
  }
}

/** @param {string} password @param {string} [salt] */
export function hashPassword(password, salt = randomBytes(16).toString("hex")) {
  return { salt, hash: scryptSync(password, salt, 32).toString("hex") };
}

/** @param {string} password @param {string} salt @param {string} hash */
export function passwordMatches(password, salt, hash) {
  const next = scryptSync(password, salt, 32);
  const prev = Buffer.from(hash, "hex");
  return next.length === prev.length && timingSafeEqual(next, prev);
}

/**
 * @param {Store} store
 * @param {string} email
 * @param {string} website
 */
export function startSignup(store, email, website) {
  const normalized = normalizeEmail(email);
  if (!emailDomain(normalized)) return { error: "Enter a valid work email." };
  if (store.users.some((user) => user.email === normalized)) {
    return { error: "An account already exists for this email. Sign in instead." };
  }
  return {
    store: { ...store, pending: { email: normalized, website: website.trim(), mode: "signup" } },
  };
}

/** @param {Store} store @param {string} email */
export function startReset(store, email) {
  const normalized = normalizeEmail(email);
  if (!emailDomain(normalized)) return { error: "Enter a valid work email." };
  return { store: { ...store, pending: { email: normalized, website: "", mode: "reset" } } };
}

/**
 * @param {Store} store
 * @param {string} email
 * @param {string} password
 * @param {string} confirm
 */
export function applyPassword(store, email, password, confirm) {
  const error = passwordError(password, confirm);
  if (error) return { error };
  const normalized = normalizeEmail(email);
  const pending = store.pending;
  if (!pending || pending.email !== normalized) return { error: "This link is invalid. Request a new one." };
  const existing = store.users.find((user) => user.email === normalized);
  const { salt, hash } = hashPassword(password);
  const users = store.users.filter((user) => user.email !== normalized);
  users.push({
    email: normalized,
    website: pending.mode === "signup" ? pending.website : (existing?.website ?? ""),
    salt,
    hash,
    ...(existing?.face ? { face: true } : {}),
    ...(existing?.faceAsk === false ? { faceAsk: false } : {}),
    ...(existing?.profile ? { profile: true } : {}),
  });
  return { store: { users, session: normalized } };
}

/** @param {Store} store @param {string} email @param {string} password */
export function authenticate(store, email, password) {
  const normalized = normalizeEmail(email);
  const user = store.users.find((account) => account.email === normalized);
  if (!user || !passwordMatches(password, user.salt, user.hash)) {
    return { error: "Email or password is incorrect." };
  }
  return { store: { ...store, session: normalized } };
}

/** @param {Store} store */
export function signInWithFace(store) {
  const user = [...store.users].reverse().find((account) => account.face);
  if (!user) return { error: "Face ID is not set up on this device. Sign in with your password first." };
  return { store: { ...store, session: user.email } };
}

/**
 * @param {Store} store
 * @param {string} email
 * @param {{ face?: boolean, faceAsk?: boolean, profile?: boolean }} patch
 */
export function patchUser(store, email, patch) {
  const normalized = normalizeEmail(email);
  if (!normalized || store.session !== normalized) return { error: "Sign in required." };
  let found = false;
  const users = store.users.map((user) => {
    if (user.email !== normalized) return user;
    found = true;
    return { ...user, ...patch };
  });
  if (!found) return { error: "Sign in required." };
  return { store: { ...store, users } };
}

/** @param {User | undefined} user */
export function nextPath(user) {
  if (!user?.face && user?.faceAsk !== false) return "/face-setup";
  if (!user?.profile) return "/profile-setup";
  return "/profile";
}
