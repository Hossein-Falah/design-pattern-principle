import type Body from "./Body.js";
import type Footer from "./Footer.js";
import type Header from "./Header.js";

export default interface DocumentFactory {
    createHeader(): Header;
    createBody(): Body;
    createFooter(): Footer;
}
