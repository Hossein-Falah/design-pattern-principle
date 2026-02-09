import type Body from "../Body.js";

export default class WordFooter implements Body {
    generate(): string {
        return "Word Footer";
    }
}
