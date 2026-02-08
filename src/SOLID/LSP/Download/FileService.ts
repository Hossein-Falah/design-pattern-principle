import IFile from "./IFile";
import IFileWithOwner from "./IFileWithOwner";
import LocalFile from "./LocalFile";

export default class FileService {
    public execute(file: IFile): void {
        if (!(file instanceof LocalFile)) throw new Error("Only LocalFile is supported");
        file.move("/home/user/desktop");
    }

    public operation(file: IFileWithOwner): void {
        file.changeOwner("/etc/nginx/site-avaliable");
    }
}
