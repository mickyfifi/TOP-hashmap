import { Pair } from "./Pair.js"

export class HashMap {

    constructor() {
        this.loadFactor = 0.75;
        this.capacity = new Array(16).fill(null);
    }

    #hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return Math.abs(hashCode % this.capacity.length);
    } 

    set(key, value) {
        const hashCode = this.#hash(key);
        if (this.capacity[hashCode] == null) {
            this.capacity[hashCode] = [];
        }

        const pair = new Pair(key, value);

        const sameKey = this.#getPair(key);

        if (sameKey !== undefined) {
            sameKey = pair;
        }
        
        this.capacity[hashCode].push(pair);

        if (this.length() >= Math.round(this.capacity * this.loadFactor)) {
            this.#grow();
        }
    }

    #getPair(key) {
        const hashCode = this.#hash(key);
        if (this.capacity[hashCode] == null) {
            return undefined;
        }

        return this.capacity[hashCode].find((currPair) => currPair.key == key);
    }

    get(key) {
        const pair = this.#getPair(key);

        if (pair === undefined) {
            return undefined;
        }

        return pair.value;
    }

    has(key) {
        return this.#getPair(key) !== undefined;
    }

    remove(key) {
        const hashCode = this.#hash(key);
        if (this.capacity[hashCode] == null) {
            return false;
        }

        const pair = this.#getPair(key);

        if (pair === undefined) {
            return false;
        }

        const index = this.capacity[hashCode].findIndex((value) => value == pair);
        if (index == -1) {
            return false;
        }

        this.capacity[hashCode].splice(index, 1);
        return true;
    }

    length() {
        return this.entries().length;
    }

    clear() {
        this.capacity = new Array(16).fill(null);
    }

    keys() {
        return this.entries().map((pairInArr) => pairInArr[0]);
    }

    values() {
        return this.entries().map((pairInArr) => pairInArr[1]);
    }

    entries() {
        const result = [];

        this.capacity.forEach((pairsArr) => {
            if (pairsArr == null)  {
                return;
            }

            pairsArr.forEach((pair) => {
                result.push([pair.key, pair.value]);
            });

        });


        return result;

    } 

    #grow() {
        const newCapacity = new Array(this.capacity.length * 2).fill(null);

        const oldEntries = this.entries();

        this.capacity = newCapacity;

        oldEntries.forEach((pairInArr) => {
            this.set(pairInArr[0], pairInArr[1]);
        });
        
    }


}