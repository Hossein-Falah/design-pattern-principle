import type TextArea from "../../../Elements/TextArea.js";

export default class TailwindTextArea implements TextArea {
    render(): string {
        return `<textarea class="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" rows="4" placeholder="Enter text here..."></textarea>`;
    }
}
