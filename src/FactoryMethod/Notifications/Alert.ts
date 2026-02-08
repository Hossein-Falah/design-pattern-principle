export default class Alert {
    private _message: string;
    private _level: string;

    constructor(message: string, level: string) {
        this._message = message;
        this._level = level;
    }

    public message(): string {
        return this._message;
    }

    public level(): string {
        return this._level;
    }
}
