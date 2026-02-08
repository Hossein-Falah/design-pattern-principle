import type RadioButton from "../../../Elements/RadioButton.js";

export default class BootstrapRadioButton implements RadioButton {
    render(): string {
        return `<div class="form-check">
                    <input class="form-check-input" type="radio" name="option" id="option1" value="1">
                    <label class="form-check-label" for="option1">
                        Option 1
                    </label>
                </div>`;
    }
}
