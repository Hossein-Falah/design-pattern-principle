import IUserProvider from "./IUserProvider";

export default class Auth {
    private _userProvider: IUserProvider;

    constructor(userProvider: IUserProvider) {
        this._userProvider = userProvider;
    }

    public check(username: string, password: string): boolean {
        const userExist = this._userProvider.findUser(username);
        if (!userExist) {
            throw new Error("User not found");
        }
        return true;
    }
}
