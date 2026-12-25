// Run locally once, from a trusted computer. Never commit your service-account JSON.
const admin = require("firebase-admin");
const [uid, serviceAccountPath] = process.argv.slice(2);
if (!uid || !serviceAccountPath) {
  console.error('Usage: node set-admin-claim.cjs "FIREBASE_AUTH_UID" "PATH_TO_SERVICE_ACCOUNT_JSON"');
  process.exit(1);
}
const serviceAccount = require(require("path").resolve(serviceAccountPath));
admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
(async () => {
  const user = await admin.auth().getUser(uid);
  const existingClaims = user.customClaims || {};
  await admin.auth().setCustomUserClaims(uid, { ...existingClaims, admin: true });
  console.log("Admin claim granted to UID:", uid);
  console.log("Sign out and sign in again to refresh the user's ID token.");
  await admin.app().delete();
})().catch(error => {
  console.error("Could not set admin claim:", error.message);
  process.exitCode = 1;
});
