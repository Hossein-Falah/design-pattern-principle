import type Footer from "../Footer.js";

export default class PDFFooter implements Footer {
    generate(): string {
        return "PDF Footer";
    }
}
