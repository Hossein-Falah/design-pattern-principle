import type Alert from "../Alert.js";
import type Notifier from "../Notifier.js";

export default class TelegramNotifier implements Notifier {
    notify(alert: Alert): void {
        console.log(`Telegram notification: ${alert.message}`);
    }
}
