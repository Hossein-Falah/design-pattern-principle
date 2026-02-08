import type FormUIFactory from "./FormUIFactory.js";

export default class FormService {
    private _formFactory: FormUIFactory;

    constructor(formFactory: FormUIFactory) {
        this._formFactory = formFactory;
    }

    public buildForm(): string {
        return `
            <form>
                ${this._formFactory.createTextArea().render()}
                ${this._formFactory.createRadioButton().render()}
                ${this._formFactory.createButton().render()}
                ${this._formFactory.createTextInput().render()}
            </form> 
        `
    }
}
