class HashTable{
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

    set(key,value){
        let index=this._hash(key);
        if(!this.keyMap[index]){ 
            this.keyMap[index]=[];
        }
        this.keyMap[index].push([key,value]);
    }

    get(key){
        let index=this._hash(key);
        if(this.keyMap[index]){ 
            for(let i=0;i<this.keyMap[index].length;i++){ 
                if(this.keyMap[index][i][0]===key){
                    return this.keyMap[index][1]
                }
            }
        }
        return undefined;
    }

    /*
    keyMap = [
     0: [ ["blue", "#0000FF"] ],
     1: [ ["red", "#FF0000"], ["green", "#00FF00"] ],
     2: [ ["cyan", "#00FFFF"] ]
    ];

    hash.keys();

    ["blue", "red", "green", "cyan"]

    */
    keys(){
        let keysArr=[];
        for(let i=0;i<this.keyMap.length;i++){
            if(this.keyMap[i]){ //only if values present in the index present then go there and take the values and if it is empty ignore it.
                for(let j=0;j<this.keyMap[i].length;j++){
                    if(!keysArr.includes(this.keyMap[i][j][0])){
                        keysArr.push(this.keyMap[i][j][0]);
                    }
                }
          }
        }
    }










    keys(){
        let keysArr=[];
        for(let i=0;i<this.keyMap.length;i++){
            if(this.keyMap[i]){
                for(let j=0;j<this.keyMap[j].length;j++){
                    if(!keysArr.includes(this.keyMap[i][j][0])){
                        keysArr.push(this.keyMap[i][j][0])
                    }
                }
            }
        }
        return keysArr;
    }

    values(){
        let valuesArr=[];
        for(let i=0;i<this.keyMap.length;i++){
            if(this.keyMap[i]){//if any arrays available in the basket go inside
                for(let j=0;j<this.keyMap[0];j++){
                    if(!valuesArr.includes(this.keyMap[i][j][1])){
                        valuesArr.push(this.keyMap[i][j][1]);
                    }
                }
            }
        }
        return valuesArr;
    }
}
let ht=new HashTable();
ht.set("hello world","goodbye!!");
ht.set("maroon","#800000")
ht.set("yellow","#FFFF00")
ht.set("olive","#808000")
ht.set("salmon","#FA8072")
ht.set("lightcoral","#F08080")
ht.set("mediumvioletred","#C71585")
ht.set("plum","#DDA0DD")
ht.set("purple","#DDA0DD")
ht.set("violet","#DDA0DD")


ht.keys().forEach(function(key){
  console.log(ht.get(key));
})