import ITemplateEngine from "./ITemplateEngine";
import ITranslator from "./ITranslator";
import Message from "./Message";
import User from "./User";

export default class ConfirmarionMailFactory {
    private templateEngine: ITemplateEngine;
    private translator: ITranslator;

    constructor(templateEngine: ITemplateEngine, translator: ITranslator) {
        this.templateEngine = templateEngine;
        this.translator = translator;
    };

    public createMessageFor(user: User): Message {
        const subject: string = this.translator.translate("plase confirm your email address");
        const body: string = this.templateEngine.render("confirm-mail", {
            confirmationCode: user.getConfirmationCode()
        });

        return new Message(subject, body, user.getEmailAddress());
    }
}
