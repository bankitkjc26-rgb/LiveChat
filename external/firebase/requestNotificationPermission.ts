import { getToken } from "firebase/messaging";
import { messaging } from "./config";

export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      return;
    }

    const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js");

    if (!registration) {
      return;
    }

    const fcmToken = await getToken(messaging(), {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    if (!fcmToken) {
      return null;
    }

    return fcmToken;

    // Save the Token to a Database here if you need
  } catch (error) {
    console.error("Error Requesting Notification Permission:", error);
    return null;
  }
};
