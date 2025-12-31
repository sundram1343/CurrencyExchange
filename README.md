🪙 Currency Converter (INR to Global)
A lightweight, clean React Native mobile application that allows users to convert Indian Rupees (INR) into various global currencies in real-time.

🚀 Features
Simple UI: Dark-themed interface for a modern look.

Real-time Calculation: Converts values instantly as you select a target currency.

Dynamic Symbols: Displays the correct currency sign ($, €, £, etc.) alongside the result.

Input Validation: Handles non-numeric inputs and empty fields gracefully.

🛠️ Tech Stack
Framework: React Native (Expo/CLI)

Language: JavaScript (ES6+)

Styling: StyleSheet (CSS-in-JS)

Icons: Unicode Flag/Currency Symbols

📦 Project Structure
Plaintext

.
├── App.js               # Main application logic and state management
├── components/
│   └── flags.js         # Currency grid component and exchange rates
├── assets/              # App images and icons
└── package.json         # Project dependencies
⚙️ Logic Overview
The app uses a Parent-Child communication pattern:

App.js (Parent): Manages state for inputValue, result, and currencySign.

Flags.js (Child): Contains the data object of currency rates and symbols.

The Hook: When a currency card is pressed, it triggers a callback function onItemPressed that sends the rate data back to the parent for calculation.

🚦 Getting Started
Prerequisites
Node.js (LTS)

React Native Environment (Android Studio or Xcode)

Expo Go app (if using Expo)

Installation
Clone the repository:

Bash

git clone https://github.com/yourusername/currency-converter.git
Navigate to the folder:


cd currency-converter
Install dependencies:


npm install
Run the app:
npx react-native run-android # For Android
# OR
npx react-native run-ios # For iOS