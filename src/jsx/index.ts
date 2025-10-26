/// <reference types="types-for-adobe/photo/2015.5"/>\nalert(String(app));\n

export function createNewDoc(name: string) {
    app.documents.add(1024, 1024, 72, name, NewDocumentMode.RGB);
}

export function createText(name: string, fontSize: number) {
    console.log(`创建字体图层${name}:${fontSize}`);

}