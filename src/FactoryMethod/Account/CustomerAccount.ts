import User from "./User";

export default class CustomerAccount {
    private _user: User;
    private _rate: number;
    private _balance: number;

    constructor(user: User, rate: number, balance: number) {
        this._user = user;
        this._rate = rate;
        this._balance = balance;
    }

    public save(): void {
        console.log("save customer account");
    }
}
