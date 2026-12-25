# JMW BUSINESS EMPIRE — Admin dashboard setup

This branch adds a private admin dashboard and Firestore rules for referral partner records, a 2% commission ledger, and withdrawal review.

## Important current limitation

The storefront currently sends orders to WhatsApp. It does not yet create verified paid-order records or automatically confirm M-Pesa payments. For now, an administrator must confirm payment independently and use **Record paid sale** to add the 2% commission. Do not record an enquiry as a paid sale. Automatic order/payment integration is a separate next step.

The partner dashboard and partner-initiated withdrawal submission are also not enabled in this first admin release. The admin can create codes and review withdrawal records once a secure partner workflow is added.

## 1. Enable Firestore

In Firebase Console, open project `jmw-business-empire` → Firestore Database → Create database if it does not already exist. Choose the appropriate production location for your users. Do not enable public/test access.

## 2. Publish the rules

In Firebase Console → Firestore Database → Rules, copy the complete contents of `firestore.rules` from this repository and click Publish.

These rules require the Firebase Authentication custom claim `admin: true` for all three admin collections. All other Firestore documents remain denied by default.

## 3. Grant the admin role to your own account (trusted computer only)

1. Sign in to the existing JMW website with the account you want to use as the owner/admin.
2. In Firebase Console → Authentication → Users, copy that account's **UID**. Do not share your password or service-account key.
3. On your own computer, install Node.js if needed, then create a private folder for this one-time admin setup.
4. In Firebase Console → Project settings → Service accounts, generate a private key and download it directly to that private folder. Never upload it to GitHub, the website, chat, or share it with anyone. Keep it private and delete it securely after the one-time operation.
5. In that folder run: `npm init -y` then `npm install firebase-admin`.
6. Save the script `scripts/set-admin-claim.cjs` from this repository into the folder.
7. Run: `node set-admin-claim.cjs "YOUR_FIREBASE_AUTH_UID" "PATH_TO_DOWNLOADED_SERVICE_ACCOUNT_JSON"`.
8. Sign out of the admin page, then sign in again so Firebase refreshes the ID token.

Only grant this role to an account you control. Never create a public “make me admin” button or put service-account credentials in browser code.

## 4. Open the dashboard

After the role is granted and the Firestore rules are published, visit:
`https://wambuajames1010-star.github.io/JMW-business-empire-online-shop/admin.html`

Sign in using your admin account. If access is denied, check that the UID is correct, the custom claim was set, and you signed out/in again.

## 5. Creating codes and recording commissions

- Create a partner with their name and phone number. The dashboard generates a unique code such as `JMW-JOHN-AB12`.
- Copy and send the referral link to the partner. The existing shop remembers the `?ref=` code in that browser and includes it in the WhatsApp order enquiry.
- Only after you independently confirm a customer's payment, record the paid order amount and a unique order reference. The dashboard calculates 2%.
- Review withdrawal requests only after the secure partner wallet/request flow is implemented. Do not mark a request paid until you have sent the M-Pesa payment.

## Security notes

- The dashboard checks a Firebase custom claim, not a hidden URL or a client-editable profile field.
- Firestore rules enforce the same admin claim on the server.
- This release does not process payments, send M-Pesa, or automatically verify orders.
- Do not put service-account JSON, passwords, private keys, or admin credentials in this repository.
