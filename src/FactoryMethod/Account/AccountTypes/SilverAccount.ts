import Account from "../Account";

export default class SilverAccount implements Account {
    intersetRate(): number {
        return .15;
    }

    minimumBalance(): number {
        return 5_000_000;
    }
}
