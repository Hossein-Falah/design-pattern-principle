export default interface ITemplateEngine {
    render(template: string, param?: object): string;
}
