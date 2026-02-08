import type Button from "../../Elements/Button.js";
import type RadioButton from "../../Elements/RadioButton.js";
import type TextArea from "../../Elements/TextArea.js";
import type TextInput from "../../Elements/TextInput.js";
import type FormUIFactory from "../../FormUIFactory.js";

import TailwindButton from "./Elements/TailwindButton.js";
import TailwindRadioButton from "./Elements/TailwindRadioButton.js";
import TailwindTextArea from "./Elements/TailwindTextArea.js";
import TailwindTextInput from "./Elements/TailwindTextInput.js";

export default class TailwindUIFactory implements FormUIFactory {
    createButton(): Button {
        return new TailwindButton();
    }

    createRadioButton(): RadioButton {
        return new TailwindRadioButton()
    }

    createTextArea(): TextArea {
        return new TailwindTextArea();
    }

    createTextInput(): TextInput {
        return new TailwindTextInput()
    }
}
