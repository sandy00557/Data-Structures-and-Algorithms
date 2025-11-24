/*
Set in HashMaps:
1Accepts a key and a value.
2hashes the key.
3)Stores the key-value pair in the hash table array via seperate chaining.

Get in HashMaps:
1)Accepts a key.
2)Hashes the key.
3)Retrieves the key-value pair in the hash table.
*/
class HashTable{

    //Why 53? 53 is a prime number, which helps spread keys more uniformly (reduces collisions).
    constructor(size=53){
        this.keyMap=new Array(size);
    }

    _hash(key){
        let total=0;
        let WEIRD_PRIME=31;
        for(let i=0;i<Math.min(key.length,100);i++){
            let char=key[i];
            let value=char.charCodeAt(0)-96;
            total=(total*WEIRD_PRIME + value)%this.keyMap.length;
        }
        return total;
    }

    // set(key,value){
    //     let index=this._hash(key);
    //     if(index)
    //     this.keyMap[index].push(value);
    //     return index;
    // }



    set(key,value){
        let index=this._hash(key);
        /*
        why we need the below if loop?
        Before first insert:
        this.keyMap = [ , , , , ]
        After checking if (!this.keyMap[index]) and creating a bucket:

        this.keyMap = [ , , [], , ]

        Now pushing value:
        this.keyMap = [ , , [ ["apple", 10] ], , ]
        */
        if(!this.keyMap[index]){ 
            this.keyMap[index]=[];
        }
        this.keyMap[index].push([key,value]);
    }

    get(key){
        let index=this._hash(key);
        if(this.keyMap[index]){ //if value present in the keyMap
            for(let i=0;i<this.keyMap[index].length;i++){ //the for loop is only to find inside the bucket not in all the indices
                // if(this.keyMap[index].key===key){
                //     return this.keyMap[index];
                // }
                /*this.keyMap[17] → [["hello", "world"]]
                Finds that ["hello", "world"][0] === "hello"
                Returns "world"
                
                An index can hold like a bucket of arrays for eg: in index 17
                this.keyMap[17]=[["hello","world"],["hi","buddy"]]
                How to access "hello"?
                this.keyMap[17][0][1]
                */
                if(this.keyMap[index][i][0]===key){
                    return this.keyMap[index][1]
                }
            }
        }
        return undefined;// this happens if the key returns empty 
    }
}
let ht=new HashTable();
ht.set("hello world","goodbye!!");