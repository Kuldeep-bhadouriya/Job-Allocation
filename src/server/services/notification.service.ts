interface Notification {
  id: string;
  recipientEmail: string;
  title: string;
  message: string;
  createdAt: string;
}

const notificationStore: Notification[] = [];

export function sendInAppNotification(recipientEmail: string, title: string, message: string) {
  const item: Notification = {
    id: crypto.randomUUID(),
    recipientEmail,
    title,
    message,
    createdAt: new Date().toISOString(),
  };

  notificationStore.unshift(item);
  return item;
}

export function listNotifications(limit = 50) {
  return notificationStore.slice(0, limit);
}
