const fs = require("fs");
const path = require("path");

// Load environment variables
require("dotenv").config({ path: path.join(process.cwd(), ".env") });

function buildServiceWorker() {
  try {
    // Đọc file template
    const templatePath = path.join(__dirname, "../lib/firebase/firebase-messaging-sw.js");

    if (!fs.existsSync(templatePath)) {
      console.error("❌ Template file not found:", templatePath);
      return;
    }

    let content = fs.readFileSync(templatePath, "utf8");

    // Replace environment variables
    const envReplacements = {
      "process.env.NEXT_PUBLIC_FIREBASE_API_KEY": `"${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}"`,
      "process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN": `"${process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN}"`,
      "process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID": `"${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}"`,
      "process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET": `"${process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET}"`,
      "process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID": `"${process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID}"`,
      "process.env.NEXT_PUBLIC_FIREBASE_APP_ID": `"${process.env.NEXT_PUBLIC_FIREBASE_APP_ID}"`,
    };

    // Thay thế environment variables
    Object.entries(envReplacements).forEach(([key, value]) => {
      content = content.replace(new RegExp(key, "g"), value);
    });

    // Đảm bảo thư mục public tồn tại
    const publicDir = path.join(__dirname, "../public");
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    // Ghi file vào public
    const outputPath = path.join(publicDir, "firebase-messaging-sw.js");
    fs.writeFileSync(outputPath, content);

    console.log("✅ firebase-messaging-sw.js built successfully!");
  } catch (error) {
    console.error("❌ Failed to build service worker:", error);
    process.exit(1);
  }
}

buildServiceWorker();
