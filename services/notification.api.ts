import http from "./http";

export interface Notification {
  _id: string;
  recipient: string;
  type: string;
  task: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

// Get user notifications
export const getUserNotifications = async (userId: string, unreadOnly?: boolean) => {
  try {
    const response = await http.get(`/notifications/user/${userId}`, {
      params: { unreadOnly }
    });
    return response.data.notifications as Notification[];
  } catch (error) {
    console.error("Error fetching notifications:", error);
    throw error;
  }
};

// Mark a notification as read
export const markNotificationAsRead = async (notificationId: string) => {
  try {
    const response = await http.patch(`/notifications/${notificationId}/read`);
    return response.data.notification as Notification;
  } catch (error) {
    console.error("Error marking notification as read:", error);
    throw error;
  }
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async (userId: string) => {
  try {
    const response = await http.patch(`/notifications/user/${userId}/read-all`);
    return response.data;
  } catch (error) {
    console.error("Error marking all notifications as read:", error);
    throw error;
  }
};

// Get unread notification count
export const getUnreadNotificationCount = async (userId: string) => {
  try {
    const response = await http.get(`/notifications/user/${userId}/unread-count`);
    return response.data.unreadCount as number;
  } catch (error) {
    console.error("Error fetching unread notification count:", error);
    throw error;
  }
};

// Delete a notification
export const deleteNotification = async (notificationId: string) => {
  try {
    const response = await http.delete(`/notifications/${notificationId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting notification:", error);
    throw error;
  }
};