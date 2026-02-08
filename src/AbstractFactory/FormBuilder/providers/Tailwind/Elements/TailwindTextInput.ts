import type TextInput from "../../../Elements/TextInput.js";

export default class TailwindTextInput implements TextInput {
    render(): string {
        return `<input type="text" class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />`;
    }
}
