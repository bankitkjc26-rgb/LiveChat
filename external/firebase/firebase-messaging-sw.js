importScripts("https://www.gstatic.com/firebasejs/10.11.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.11.1/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// Tạo broadcast channel để giao tiếp với main thread
const notificationChannel = new BroadcastChannel("notification-sound");

messaging.onBackgroundMessage((payload) => {
  console.log("payload: ", payload);

  // Kiểm tra nếu payload yêu cầu sound thì mới gửi tín hiệu phát âm thanh
  const shouldPlaySound =
    payload.data?.sound === "true" || payload.notification?.sound === "true" || payload.data?.playSound === "true";

  if (shouldPlaySound) {
    console.log("Sound requested, sending signal to play notification sound");
    notificationChannel.postMessage({
      type: "PLAY_NOTIFICATION_SOUND",
      payload: payload,
    });
  }

  // const notificationTitle = payload.notification.title;
  // const notificationOptions = {
  //   body: payload.notification.body,
  //   icon: payload.notification.icon,
  //   // badge: "/favicon.ico",
  //   vibrate: [200, 100, 200], // Rung trên mobile
  //   requireInteraction: false, // Cho phép tự động ẩn
  //   data: { url: payload.fcmOptions?.link || payload.data?.link || "/" },
  // };

  // self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "/";

  // Kiểm tra xem có cửa sổ client nào đang mở không
  event.waitUntil(
    clients.matchAll({ type: "window" }).then((clientList) => {
      // Nếu có cửa sổ đang mở, focus vào nó và điều hướng
      for (const client of clientList) {
        if (client.url === targetUrl && "focus" in client) {
          return client.focus();
        }
      }

      // Nếu không có cửa sổ nào đang mở, mở cửa sổ mới
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    }),
  );
});
