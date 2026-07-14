import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const requestPermissions = async (): Promise<boolean> => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
};

export const scheduleMealReminders = async (
  lunchTime: string = "13:00",
  dinnerTime: string = "19:00"
) => {
  await Notifications.cancelAllScheduledNotificationsAsync();

  const [lunchHour, lunchMinute] = lunchTime.split(":").map(Number);
  const [dinnerHour, dinnerMinute] = dinnerTime.split(":").map(Number);

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "NutriFlow",
      body: "Don't forget to log your lunch!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: lunchHour,
      minute: lunchMinute,
    },
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "NutriFlow",
      body: "Time to log your dinner!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: dinnerHour,
      minute: dinnerMinute,
    },
  });
};

export const cancelMealReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};
