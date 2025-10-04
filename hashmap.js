class HashMap {
    constructor() {
        this.loadFactor = .75;
        this.capacity = 16;
        this.size = 0;
        this.buckets = new Array(this.capacity).fill(null);
    }

    expandIfNeeded(){
        if((this.size / this.capacity) > this.loadFactor){
            const newBuckets = new Array(this.capacity).fill(null);
            this.buckets.concat(newBuckets);
            this.capacity *= 2;
        }
    }

    set(key, value) {
        let index = hash(key) % this.capacity;
        if(this.buckets[index]){
            if(this.buckets[index] == key){
                this.buckets[index].value = value;
                return;
            }
            while (this.buckets[index]) {
                index++;
                if (index == this.capacity - 1) {
                    index = 0;
                }
            }
        }
        this.buckets[index] = {key : value};
        this.size++;
        this.expandIfNeeded();
    }

    get(key){
        let index = this.buckets[hash(key)];
        if(this.buckets[index] == key){
            return this.buckets[index].value;
        }
        let count = 0;
        while (this.buckets[index] != key){
            index++;
            count++;
            if(index == this.capacity - 1) {
                index = 0;
            }
            if(this.buckets[index] == key){
                return this.buckets[index].value;
            }
            if(count >= this.size){
                return null;
            }
        }
    }

    has(key){
        let index = this.buckets[hash(key)];
        if(this.buckets[index] == key){
            return true;
        }
        let count = 0;
        while (this.buckets[index] != key){
            index++;
            count++;
            if(index == this.capacity - 1) {
                index = 0;
            }
            if(this.buckets[index] == key){
                return true;
            }
            if(count >= this.size){
                return false;
            }
        }
    }

    remove(key){
        let index = this.buckets[hash(key)];
        if(this.buckets[index] == key){
            this.buckets[index] = null;
            this.size--;
            return true;
        }
        let count = 0;
        while (this.buckets[index] != key){
            index++;
            count++;
            if(index == this.capacity - 1) {
                index = 0;
            }
            if(this.buckets[index] == key){
                this.buckets[index] = null;
                this.size--;
                return true;
            }
            if(count >= this.size){
                return false;
            }
        }
    }

    length(){
        return this.size;
    }

    clear(){
        for(let i = 0; i < this.capacity; i++){
            this.buckets[i] = null;
        }
    }

    keys(){
        let keys = [];
        for(let i = 0; i < this.capacity; i++){
            if(this.buckets[i]){
                keys.push(this.buckets[i]);
            }
        }
        return keys;
    }

    values(){
        let values = [];
        for(let i = 0; i < this.capacity; i++){
            if(this.buckets[i]){
                values.push(this.buckets[i].value);
            }
        }
        return values;
    }

    entries(){
        let entries = [];
        for(let i = 0; i < this.capacity; i++){
            if(this.buckets[i]){
                const key = this.buckets[i];
                const value = this.buckets[i].value;
                entries.push({key : value});
            }
        }
        return entries;
    }
}

function hash(key){
    let hashcode = 0;

    const primenumber = 31;
    for(let i = 0; i < key.length; i++){
        hashcode = primenumber * hashcode + key.charCodeAt(i);

        //prevents overflow
        hashcode = hashcode % 2147483647;
    }
    return hashcode;
}