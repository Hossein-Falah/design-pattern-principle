import IFile from "./IFile";

export default class LocalFile implements IFile {
    rename(newName: string): void {

    }

    move(path: string): void {

    }

    copy(path: string): void {

    }

    changeOwner(owner: string): void {

    }

    public changePermission() {
        console.log("changed permission");
    }
}
