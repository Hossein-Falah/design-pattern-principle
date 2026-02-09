import type Body from "../Body.js";
import type Footer from "../Footer.js";
import type Header from "../Header.js";

import type DocumentFactory from "../DocumentFactory.js";

import PDFBody from "./PDFBody.js";
import PDFFooter from "./PDFFooter.js";
import PDFHeader from "./PDFHeader.js";

export default class PDFFactory implements DocumentFactory {
    createHeader(): Header {
        return new PDFHeader();
    }

    createBody(): Body {
        return new PDFBody();
    }

    createFooter(): Footer {
        return new PDFFooter()
    }
}
