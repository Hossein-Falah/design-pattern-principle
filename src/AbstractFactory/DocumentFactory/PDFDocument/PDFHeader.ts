import type Header from "../Header.js";

export default class PDFHeader implements Header {
    generate(): string {
        return "PDF Header";
    }
}
