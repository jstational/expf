/*
 * The interpreter for an esoteric programming language called Expf, which is licensed under the MIT license
 */
function normFilePath(rawPath: string): string {
    const t = rawPath.trim().replace(/\\/g, "/").replace(/^\/+/, "");
    if(!t) throw new Error("[Expf]: Virtual path cannot be empty");
    return t;
}

function getName(normalizedPath: string): string {
    const slash = normalizedPath.lastIndexOf("/");
    if(slash === -1) throw new Error("[Expf]: Virtual file cannot have an empty name")
    return normalizedPath.slice(slash + 1)
}

function getExtension(fileName: string): string {
    const dot = fileName.lastIndexOf(".");
    if(dot <= 0 || dot === fileName.length - 1) return "";
    return fileName.slice(dot + 1).toLowerCase();
}

export class ExpfInterpreter {
    private archive: ExpfArchive;
    private threads: Map<string, ExpfThread>;

    constructor(archive: ExpfArchive) {
        this.archive = archive;
    }

    run(): void {
        main: ExpfFile = getMainScript();
    }
}

class ExpfThread {
    readonly name: string;
}

export class ExpfArchive {
    readonly name: string;
    private mainPath: string;
    private readonly fs: Map<string, ExpfFile>;

    constructor(name: string) {
        this.name = name;
        mainPath = "";
    }

    getMainPath(): string {
        return mainPath;
    }

    getFile(path: string): ExpfFile {
        return fs.get(path);
    }

    getMainScript(): ExpfFile {
        if(mainPath == "") throw new Error("No main script set");
        return fs.get(mainPath);
    }

    getFiles(): ExpfFile[] {
        return Array.from(fs.values());
    }

    addMainScript(file: ExpfFile) {
        mainPath = file.virtualPath;
        fs.set(file.virtualPath, file);
    }

    addFile(file: ExpfFile) {
        fs.set(file.virtualPath, file);
    }

    addFiles(files: ExpfFile[]) {
        for(const file of files) addFile(file);
    }
}

export class ExpfFile {
    readonly virtualPath: string;
    readonly name: string;
    readonly extension: string;
    readonly content: Uint8Array;
    readonly isScript: boolean;

    constructor(virtualPath: string, content: Uint8Array) {
        this.virtualPath = normFilePath(virtualPath);
        name = getName(this.virtualPath);
        extension = getExtension(this.virtualPath);
        this.content = content;
        isScript = extension === ".expf";
    }

    setPath(newPath: string): ExpfFile {
        return new ExpfFile(newPath, content);
    }

    setContent(newContent: Uint8Array): ExpfFile {
        return new ExpfFile(virtualPath, newContent);
    }
}