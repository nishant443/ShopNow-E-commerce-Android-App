# 🛍️ ShopNow — E-Commerce App (Flipkart/Myntra Style)

A complete, production-ready React Native e-commerce app built with Expo.

---

## 📱 Features

| Feature | Details |
|---|---|
| 🏠 Home Screen | Banner carousel, category chips, featured/trending/electronics/fashion rows |
| 🔍 Search | Live search across all products and brands |
| 📦 Product Detail | Image gallery, color/size selector, quantity, reviews, similar products |
| 🛒 Cart | Add/remove/update items, price breakdown, savings, free delivery progress |
| ✅ Checkout | 3-step: Address → Payment → Review & Place Order |
| ❤️ Wishlist | Save products, move to cart |
| 👤 Profile | Order history, stats, menu |
| 📋 Orders | Full order history with tracking info |
| 🗂️ Category | Filter by category, sort by price/rating/discount, grid/list toggle |

---

## 🚀 Setup Instructions (Beginner Friendly)

### Step 1 — Install Node.js
Download and install from: https://nodejs.org (choose LTS version)

Verify installation:
```
node --version
npm --version
```

---

### Step 2 — Install Expo CLI
Open terminal / command prompt and run:
```
npm install -g expo-cli
```

---

### Step 3 — Extract the Project
Unzip `ShopNow.zip` to any folder, for example:
```
C:\Projects\ShopNow       (Windows)
~/Projects/ShopNow        (Mac/Linux)
```

---

### Step 4 — Install Dependencies
Navigate into the project folder:
```
cd ShopNow
npm install
```
This installs all required packages (takes 1-3 minutes).

---

### Step 5 — Run the App

#### Option A: On Your Phone (Easiest)
1. Install **Expo Go** app on your Android phone from Play Store
2. Run in terminal:
   ```
   npx expo start
   ```
3. A QR code will appear in terminal
4. Open Expo Go → Scan QR code
5. App loads on your phone! 🎉

#### Option B: On Android Emulator
1. Install Android Studio: https://developer.android.com/studio
2. Set up an emulator (AVD Manager → Create Virtual Device)
3. Start the emulator
4. Run:
   ```
   npx expo start --android
   ```

#### Option C: In Web Browser (Quick Preview)
```
npx expo start --web
```
Note: Some native features may look different in browser.

---

## 📦 Build APK for Play Store

### Step 1 — Create Expo Account
Sign up free at: https://expo.dev

### Step 2 — Install EAS CLI
```
npm install -g eas-cli
eas login
```

### Step 3 — Configure Build
```
eas build:configure
```

### Step 4 — Build APK (Android)
```
eas build --platform android --profile preview
```
This takes ~10 minutes. You'll get a download link for the APK.

### Step 5 — Build AAB for Play Store
```
eas build --platform android --profile production
```
Upload the `.aab` file to Google Play Console.

---

## 🗂️ Project Structure

```
ShopNow/
├── App.js                          ← Entry point
├── app.json                        ← App config (name, icon, etc.)
├── package.json                    ← Dependencies
├── babel.config.js                 ← Babel config
└── src/
    ├── data/
    │   └── products.js             ← All product data (21 products, 8 categories)
    ├── navigation/
    │   └── AppNavigator.js         ← Tab + Stack navigation
    ├── screens/
    │   ├── HomeScreen.js           ← Home with banners & product rows
    │   ├── ProductScreen.js        ← Product detail page
    │   ├── CategoryScreen.js       ← Browse with filters & sort
    │   ├── CartScreen.js           ← Shopping cart
    │   ├── CheckoutScreen.js       ← 3-step checkout
    │   ├── OrderSuccess.js         ← Order confirmation
    │   ├── OrdersScreen.js         ← Order history
    │   ├── SearchScreen.js         ← Live search
    │   ├── WishlistScreen.js       ← Saved items
    │   └── ProfileScreen.js        ← User profile & menu
    └── utils/
        ├── AppContext.js           ← Global state (cart, wishlist, orders)
        └── theme.js                ← Colors, fonts, sizes
```

---

## 🛠️ Customization Guide

### Change App Name
Edit `app.json`:
```json
"name": "YourAppName",
"slug": "your-app-name"
```

### Change Colors / Theme
Edit `src/utils/theme.js`:
```js
export const COLORS = {
  primary: '#FF3F6C',   // ← Change to your brand color
  secondary: '#FF7643',
  ...
};
```

### Add More Products
Edit `src/data/products.js` — copy any product block and update the fields.

### Change App Icon
Replace `assets/icon.png` with your own 1024×1024 PNG.

---

## 📋 Dependencies

| Package | Purpose |
|---|---|
| expo ~51 | App framework |
| react-navigation | Screen navigation |
| expo-linear-gradient | Gradient backgrounds |
| @expo/vector-icons | Ionicons icon set |
| react-native-safe-area-context | Safe area handling |
| react-native-screens | Native screen optimization |

---

## ❓ Common Issues

**Error: `npm install` fails**
→ Make sure Node.js 18+ is installed. Run `node --version`.

**QR code doesn't work**
→ Make sure phone and computer are on the same WiFi network.

**Expo Go shows error**
→ Run `npx expo start --clear` to clear cache.

**Metro bundler stuck**
→ Press `r` in terminal to reload, or `Ctrl+C` then run again.

---

## 📞 Support
- Expo Docs: https://docs.expo.dev
- React Navigation: https://reactnavigation.org
- Expo Forums: https://forums.expo.dev

---

Built with ❤️ using React Native + Expo
