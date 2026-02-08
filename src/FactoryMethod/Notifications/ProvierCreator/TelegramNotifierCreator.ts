import type Notifier from "../Notifier.js";
import NotifierService from "../NotifierService.js";
import TelegramNotifier from "../Providers/TelegramNotifier.js";

export default class TelegramNotifierCreator extends NotifierService {
    public createNotifier(): Notifier {
        return new TelegramNotifier()
    }
}
