import type Body from "../Body.js";

export default class WordBody implements Body {
    generate(): string {
        return "Word Body";
    }
}
