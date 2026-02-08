import type RadioButton from "../../../Elements/RadioButton.js";

export default class TailwindRadioButton implements RadioButton {
    render(): string {
        return `<label class="inline-flex items-center">
                    <input type="radio" class="form-radio text-blue-500" name="option" value="1">
                    <span class="ml-2">Option 1</span>
                </label>`;
    }
}
