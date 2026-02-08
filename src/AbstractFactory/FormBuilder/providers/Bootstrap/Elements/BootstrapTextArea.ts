import type TextArea from "../../../Elements/TextArea.js";

export default class BootstrapTextArea implements TextArea {
    render(): string {
        return `<textarea class="form-control" rows="3" placeholder="Enter text here..."></textarea>`;
    }
}
