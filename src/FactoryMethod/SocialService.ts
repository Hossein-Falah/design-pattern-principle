import MessagePublisher from "./MessagePublisher";

export default class SocialService {
    private _publisher: MessagePublisher;

    constructor(publisher: MessagePublisher) {
        this._publisher = publisher;
    }
}
