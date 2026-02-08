import type Button from "../../../Elements/Button.js";

export default class TailwindButton implements Button {
    render(): string {
        return `<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Click Me</button>`;
    }
}
