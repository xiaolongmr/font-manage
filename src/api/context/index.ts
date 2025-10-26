import { Fonts } from "../Fonts";
import { Collection } from "../collection";
import { User } from "../user";
import { Store } from "../store";

export class Context {
    public user: User = new User()
    public fonts: Fonts = new Fonts()
    public collection: Collection = new Collection()
    public store: Store = new Store()
    
    constructor() {

    }
}