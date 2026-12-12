import assert from "node:assert/strict";
import { test } from "node:test";
import {
  applyPassword,
  authenticate,
  emailDomain,
  emptyStore,
  nextPath,
  parseStore,
  passwordError,
  patchUser,
  signInWithFace,
  startReset,
  startSignup,
} from "./auth.mjs";

test("emailDomain reads the host and nothing else", () => {
  assert.equal(emailDomain("nikhil@sparrl.com"), "sparrl.com");
  assert.equal(emailDomain("  A@B.COM "), "b.com");
  assert.equal(emailDomain("nope"), "");
  assert.equal(emailDomain("a@b@c"), "");
});

test("passwordError rejects short and mismatched passwords", () => {
  assert.equal(passwordError("short", "short"), "Password must be at least 8 characters.");
  assert.equal(passwordError("longenough", "different"), "Passwords do not match. Please re-enter.");
  assert.equal(passwordError("longenough", "longenough"), "");
});

test("signup, sign-in, and reset share one account", () => {
  const started = startSignup(emptyStore(), "Ada@Example.com", "example.com");
  assert.equal(started.error, undefined);
  const saved = applyPassword(started.store, "ada@example.com", "longenough", "longenough");
  assert.equal(saved.store.session, "ada@example.com");

  assert.equal(authenticate(saved.store, "ada@example.com", "wrongpass").error, "Email or password is incorrect.");
  assert.equal(authenticate(saved.store, "ada@example.com", "longenough").store.session, "ada@example.com");
  assert.match(startSignup(saved.store, "ada@example.com", "").error, /already exists/);

  const reset = startReset(saved.store, "ada@example.com");
  const changed = applyPassword(reset.store, "ada@example.com", "newpassword", "newpassword");
  assert.equal(changed.store.users[0].website, "example.com");
  assert.equal(authenticate(changed.store, "ada@example.com", "longenough").error, "Email or password is incorrect.");
  assert.equal(authenticate(changed.store, "ada@example.com", "newpassword").store.session, "ada@example.com");
  const unverified = startReset(emptyStore(), "missing@example.com");
  assert.equal(unverified.error, undefined);
  const created = applyPassword(unverified.store, "missing@example.com", "longenough", "longenough");
  assert.equal(created.store.session, "missing@example.com");
  assert.match(startReset(emptyStore(), "not-an-email").error, /valid work email/);
  assert.match(applyPassword(emptyStore(), "ada@example.com", "longenough", "longenough").error, /invalid/);
});

test("face and profile flags survive sign-in and password reset", () => {
  const saved = applyPassword(startSignup(emptyStore(), "ada@example.com", "example.com").store, "ada@example.com", "longenough", "longenough");
  assert.equal(nextPath(saved.store.users[0]), "/face-setup");
  assert.match(signInWithFace(saved.store).error, /not set up/);
  const faced = patchUser(saved.store, "ada@example.com", { face: true });
  assert.equal(signInWithFace(faced.store).store.session, "ada@example.com");
  const parsed = parseStore(JSON.stringify(faced.store));
  const reset = applyPassword(startReset(parsed, "ada@example.com").store, "ada@example.com", "newpassword", "newpassword");
  assert.equal(reset.store.users[0].face, true);
  assert.equal(nextPath({ ...reset.store.users[0], face: false, faceAsk: false }), "/profile-setup");
  assert.equal(nextPath({ ...reset.store.users[0], profile: true }), "/profile");
});
