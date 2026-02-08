import type Button from "./Elements/Button.js";
import type RadioButton from "./Elements/RadioButton.js";
import type TextArea from "./Elements/TextArea.js";
import type TextInput from "./Elements/TextInput.js";

export default interface FormUIFactory {
    createTextArea(): TextArea;
    createRadioButton(): RadioButton;
    createButton(): Button;
    createTextInput(): TextInput;
}
