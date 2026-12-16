/*
 * The interpreter for an esoteric programming language called Expf, which is licensed under the MIT license
 */
function normFilePath(rawPath: string): string {
    const t = rawPath.trim().replace(/\\/g, "/").replace(/^\/+/, "");
    if(!t) throw new Error("[Expf]: Virtual path cannot be empty.");
    return t;
}

function getName(normalizedPath: string): string {
    const parts = normalizedPath.split("/");
    return parts[parts.length - 1];
}

function getExtension(fileName: string): string {
    const dot = fileName.lastIndexOf(".");
    if(dot <= 0 || dot === fileName.length - 1) return "";
    return fileName.slice(dot + 1).toLowerCase();
}

export class ExpfArchive {
    private name: string;
    private virtualFilesystem: Map<string, VirtualExpfFile>;
    private classpath: Map<string, ExpfScript>;

    constructor(name: string) {
        if(!name.trim()) throw new Error("[Expf]: Archive name cannot be empty");
    }

    getName(): string {
        return this.name;
    }

    addScript(virtualPath: string, content: Promise<Uint8Array>) {}

    addScript(virtualPath: string, content: string) {}

    addAsset(virtualPath: string, content: Uint8Array) {}

    addAsset(virtualPath: string, content: Promise<Uint8Array>) {}
}

export class VirtualExpfFile {
    private virtualPath: string;
    private name: string;
    private extension: string;
    private content: Uint8Array;
}

export class ExpfScript {
    private virtualPath: string;
    private name: string;
    private content: string;
}