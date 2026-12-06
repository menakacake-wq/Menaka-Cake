# Menaka Cake POS

Firebase project `manaka-cake`. The customer ordering page is `/` and the owner POS is `/pos.html`. Use the Owner account already created in Firebase Authentication.

## Deploy

From this folder, with the Firebase CLI installed and signed in as a project administrator:

```sh
firebase deploy --only firestore:rules,hosting
```

This deploys the complete rules supplied here along with both pages. If publishing the rules manually, use the entire `firestore.rules` file in Firebase Console → Firestore Database → Rules. The earlier Owner-only order rule cannot accept customer submissions or store workspace settings.

For GitHub, commit the contents of this folder to your repository. For automatic Hosting deployment, run `firebase init hosting:github` and follow its prompts. The Hosting workflow does not deploy future Firestore rule changes automatically.

## First test

1. Open `https://manaka-cake.web.app/pos.html` and sign in.
2. Review product names and prices, branch details and ordering settings. Starter catalog prices and recipes come from the original preview. Inventory starts at zero and demo orders are excluded. Set real details before giving customers the link.
3. In POS Settings select **Publish customer menu**. When prices, products, branches or public ordering instructions change, save and publish the menu again.
4. Open `https://manaka-cake.web.app/` on a second device. Submit a test order and check **Orders** in the POS for status **Requested**. Review pricing, confirm it, and verify the saved status after reloading.
5. Cancel the test order before taking real bookings.

Customer submissions store the selected product IDs and quantities. The POS calculates prices from its current catalog and shows the customer estimate as subject to confirmation. Delivery fees are added by the owner. Staff records are visible to the configured Owner UID only. The customer website allows new order requests without customer accounts. The packaged UI supports one Owner account; cashier access and refunds require separate implementation. Preview browser data is not imported.
