
enum LoginStatus {
    loggedIn = 'loggedIn',
    notLoggedIn = 'notLoggedIn',
}

export class User implements App.User {
    private _mail: string = ''
    private _name: string = ''
    private _status: LoginStatus = LoginStatus.notLoggedIn

    constructor() {

    }

    public get mail() {
        return this._mail
    }
    public get name() {
        return this._name
    }
    public get status() {
        return this._status
    }
}