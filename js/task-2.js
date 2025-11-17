class Storage {
	#items;

	constructor(email) {
		this.#items = email;
	}

	getItems() {
		return this.#items;
	}

	addItem(item) {
		this.#items.push(item);
	}

	removeItem(item) {
		this.#items = this.#items.filter(indexItem => indexItem !== item);
	}
}

const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem("Droid");
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem("Prolonger");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]

storage.removeItem("Scaner");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
