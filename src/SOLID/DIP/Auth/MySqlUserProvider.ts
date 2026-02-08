import IUserProvider from "./IUserProvider";

export default class MysqlUserProvider implements IUserProvider {
    private _userProvider: IUserProvider;

    constructor(userProvider: IUserProvider) {
        this._userProvider = userProvider;
    }


    findUser(username: string): boolean {
        const userExist = this._userProvider.findUser(username);
        if (!userExist) {
            throw new Error("User not found");
        }
        return true;
    }
}
