import type DocumentFactory from "./DocumentFactory.js";

export default class DocumentService {
    private _documentFactory: DocumentFactory;

    constructor(documentFactory: DocumentFactory) {
        this._documentFactory = documentFactory;
    }

    createDocument(): string {
        return `
            ${this._documentFactory.createHeader().generate()}\n
            ${this._documentFactory.createBody().generate()}\n
            ${this._documentFactory.createFooter().generate()}
        `;
    }
}
