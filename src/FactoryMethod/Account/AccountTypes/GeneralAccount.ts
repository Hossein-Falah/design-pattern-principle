import Account from "../Account";

export default class GeneralAccount implements Account {
    intersetRate(): number {
        return .10;
    }

    minimumBalance(): number {
        return 1_000_000;
    }
}
