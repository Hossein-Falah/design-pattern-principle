import type Button from "../../../Elements/Button.js";

export default class BootstrapButton implements Button {
    render(): string {
        return `<button type="button" class="btn btn-primary">Bootstrap Button</button>`;
    }
}
