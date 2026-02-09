import type Body from "../Body.js";

export default class WordHeader implements Body {
    generate(): string {
        return "Word Header";
    }
}
