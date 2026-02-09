import type Body from "../Body.js";

export default class PDFBody implements Body {
    generate(): string {
        return "PDF Body";
    }
}
