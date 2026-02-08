import type Button from "../../Elements/Button.js";
import type RadioButton from "../../Elements/RadioButton.js";
import type TextArea from "../../Elements/TextArea.js";
import type TextInput from "../../Elements/TextInput.js";
import type FormUIFactory from "../../FormUIFactory.js";
import BootstrapRadioButton from "./Elements/BootstrapRadioButton.js";
import BootstrapTextArea from "./Elements/BootstrapTextArea.js";
import BootstrapTextInput from "./Elements/BootstrapTextInput.js";

export default class BootstrapUIFactory implements FormUIFactory {
    createButton(): Button {
        return new BootstrapTextArea();
    }

    createRadioButton(): RadioButton {
        return new BootstrapRadioButton()
    }

    createTextArea(): TextArea {
        return new BootstrapTextArea();
    }

    createTextInput(): TextInput {
        return new BootstrapTextInput()
    }
}
