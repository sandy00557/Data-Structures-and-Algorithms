//Remove - Removing a node in a Doubly Linked List by a certain position
class Node{
    constructor(val){
        this.val=val;
        this.next=null;
        this.prev=null;
    }
}

class DoublyLinkedList{
    constructor(){
        this.head=null;
        this.tail=null;
        this.length=0;
    }
    push(val){
        var newNode=new Node(val);
        if(!this.head){
            this.head=newNode;
            this.tail=newNode;
        } 
        else{
            this.tail.next=newNode;
            newNode.prev=this.tail;
            this.tail=newNode;
        }
        this.length++;
        return this;
    }

    pop(){
        if(this.length===0) return undefined;
        var oldTail=this.tail;
        if(this.length===1){
            this.head=null;
            this.tail=null;
        } 
        else{
            this.tail=oldTail.prev;
            this.tail.next=null;
            oldTail.prev=null;
            
        }
        this.length--;
        return oldTail;
    }

    shift(){
        if(this.length===0) return undefined;
        var oldhead=this.head;
        if(this.length===1){
            this.head=null;
            this.tail=null;
        }
        else{
            this.head=oldhead.next;
            this.head.prev=null;
            oldhead.next=null;

        }
        this.length--;
        return oldhead;
    }


    unshift(val){
        var newNode=new Node(val);
        if(this.length===0){
            this.head=newNode;
            this.tail=newNode;
        }
        else{
            newNode.next=this.head;
            this.head.prev=newNode;
            this.head=newNode;
            newNode.prev=null;

        }
        this.length++;
        return newNode;
    }

    get(index){
      if(index<0 || index>=this.length) return null;
      let current_last;
      let counter;
      if(index<this.length/2){
        counter=0;
        current_last=this.head;
        while(counter!==index){
          current_last=current_last.next;
          counter++;
        }
      }
      else{
        counter=this.length-1;
        current_last=this.tail;
        while(counter!==index){
          current_last=current_last.prev;
          counter--;
        }
      }
      return current_last;
    }

    set(index,val){
        if(index<0 || index>=this.length) return null;
        let oldValue=this.get(index);
        if(oldValue)
        {
          oldValue.val=val;
        }      
        return oldValue;
    }


    insert(index,val){
        if(index<0 || index>this.length) return undefined;
        if(index==this.length){
            return this.push(val);
        }
        else if(index===0){
            return this.unshift(val);
        }
        else{
            let oldVal=this.get(index);
            let beforeVal=oldVal.prev;
            var newNode=new Node(val);
            beforeVal.next=newNode;
            oldVal.prev=newNode;
            newNode.prev=beforeVal;
            newNode.next=oldVal;
            this.length++;
        }
        return newNode;

    }

    remove(index){
        if(index<0 || index>=this.length) return undefined;
        if(index===0){
            return this.shift();
        }
        if(index===this.length-1){
            return this.pop();
        }
        let removalVal=this.get(index);
        let prevVal=removalVal.prev;
        let nextVal=removalVal.next;
        removalVal.prev=null;
        removalVal.next=null;
        prevVal.next=nextVal;
        nextVal.prev=prevVal;
        this.length--;
        return removalVal;
    }
}


var list=new DoublyLinkedList();

console.log(list.push(14));
console.log(list.push(20));

console.log(list.push(22));

console.log(list.push(60));
console.log(list.push(25));
console.log(list.push(12));
console.log(list.push(43));
console.log(list.push(11))// console.log("Getted List Index value",list.get(8));
// console.log("Setting List Index Value",list.set(4,30));
// console.log("Getting Value of Index 4: ",list.get(4));

// console.log("Inserting the value: ",list.insert(0,9));

// console.log("Getting INdex value of 0 : ",list.get(0));
// console.log("Getting INdex value of 1 : ",list.get(1));
// console.log("Getting INdex value of 2 : ",list.get(2));


console.log("Removal of values",list.remove(4));
console.log("Vale After Removed",list.get(4));
console.log("Vale After Removed in Previous",list.get(3));
console.log("Value After Removed in Next",list.get(5));



// console.log("-------------"+)
