import type Alert from "./Alert.js";

export default interface Notifier {
    notify(alert: Alert): void;
}
