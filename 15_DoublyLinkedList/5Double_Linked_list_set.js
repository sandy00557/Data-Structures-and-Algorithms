//Set - replacing the value of a node to the Doubly Linked List.

//SHIFTING - Removing a node from the beginning of the Doubly Linked List.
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
            //head → [14] ⇄ [20] ← tail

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
            // this.tail.next=null; Everynode has default null. so dont need it
        }
        else{
            newNode.next=this.head;//we should always first connect with the next and then go with previous
            this.head.prev=newNode;
            // newNode=this.head; we already created newNode and assigned the value so it cannot be agin assigned
            this.head=newNode;
            newNode.prev=null;

        }
        this.length++;
        return newNode;
    }

    get(index){
      // let current=this.head;
      // let last=this.tail;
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
        // return current_last;
      }
      // else if(index>=this.length/2){
      else{
        counter=this.length-1;
        current_last=this.tail;
        while(counter!==index){
          current_last=current_last.prev;
          counter--;
        }
        // return current_last;
      }
      return current_last;
    }

    set(index,val){
        if(index<0 || index>=this.length) return null;
        let oldValue=this.get(index);
        if(oldValue)
        {
          // oldValue=val; it only reassigns the local variable not the value 
          oldValue.val=val;
        }      
        return oldValue;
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
console.log(list.push(11));
console.log("Getted List Index value",list.get(8));
console.log("Setting List Index Value",list.set(4,30));
console.log("Getting Value of Index 4: ",list.get(4));
