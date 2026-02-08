import Account from "../Account";

export default class GoldAccount implements Account {
    intersetRate(): number {
        return .20;
    }

    minimumBalance(): number {
        return 10_000_000;
    }
}
