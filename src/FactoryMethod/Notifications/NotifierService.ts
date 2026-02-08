import type Notifier from "./Notifier.js";

export default abstract class NotifierService {
    public notify(alert: any): void {
        const notifier: Notifier = this.createNotifier();
        notifier.notify(alert);
    }    

    public abstract createNotifier(): Notifier;
}
