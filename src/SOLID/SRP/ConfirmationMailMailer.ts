import ConfirmarionMailFactory from "./ConfirmationMailFactory";
import IMailer from "./IMailer";

import Message from "./Message";
import User from "./User";

export default class ConfirmarionMailMailer {
    private mailer: IMailer;
    private confirmarionMailFactory: ConfirmarionMailFactory;

    constructor(mailer: IMailer, confirmarionMailFactory: ConfirmarionMailFactory) {
        this.mailer = mailer;
        this.confirmarionMailFactory = confirmarionMailFactory;
    };

    public sendTo(user: User): void {
        const message: Message = this.confirmarionMailFactory.createMessageFor(user);
        this.sendMessage(message);
    };

    private sendMessage(message: Message): void {
        this.mailer.send(message);
    }
}
