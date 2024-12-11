/**
 * This is intended to store sessionToken/clientId pairs
 * So I need to be able to retrieve a clientId from a session token
 * but also to set a session token for a unique client.
 * So I needed to be able to index and temper in both ways, as well a keeping unicity between values
 * That's the result.
 */

class BilateralMap {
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

module.exports = BilateralMap;