import MessagePublisher from "../MessagePublisher";
import Publisher from "../Publisher";

export default class TwitterMessagePublisher extends MessagePublisher {
    public createPublisher(): Publisher {
        return new TwitterMessagePublisher();
    }
}
