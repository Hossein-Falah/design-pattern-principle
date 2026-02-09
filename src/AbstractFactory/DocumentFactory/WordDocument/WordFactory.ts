import type Body from "../Body.js";
import type Footer from "../Footer.js";
import type Header from "../Header.js";

import type DocumentFactory from "../DocumentFactory.js";

import WordBody from "./WordBody.js";
import WordFooter from "./WordFooter.js";
import WordHeader from "./WordHeader.js";

export default class WordFactory implements DocumentFactory {
    createBody(): Body {
        return new WordBody();
    }

    createFooter(): Footer {
        return new WordFooter();
    }

    createHeader(): Header {
        return new WordHeader();
    }
}
