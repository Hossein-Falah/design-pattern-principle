import type TextInput from "../../../Elements/TextInput.js";

export default class BootstrapTextInput implements TextInput {
    render(): string {
        return `<input type="text" class="form-control" />`;
    }
}
