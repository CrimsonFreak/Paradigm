class UniqueKeyValueStore {
  constructor() {
    this.keyValueStore = {};
    this.valueKeyStore = {};
  }

  set(key, value) {
    if (this.valueKeyStore.hasOwnProperty(value)) {
      const oldKey = this.valueKeyStore[value];
      delete this.valueKeyStore[value];
      delete this.keyValueStore[oldKey];
    }

    // Set the new key-value pair
    this.keyValueStore[key] = value;
    this.valueKeyStore[value] = key;
  }

  get(key) {
    return this.keyValueStore[key];
  }

  getByValue(value) {
    return this.valueKeyStore[value];
  }

  getAllKeys() {
    return Object.keys(this.keyValueStore);
  }

  getAllValues() {
    return Object.values(this.keyValueStore);
  }
}

module.exports = UniqueKeyValueStore;