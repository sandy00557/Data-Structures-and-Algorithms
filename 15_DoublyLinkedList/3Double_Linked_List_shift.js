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
}


var list=new DoublyLinkedList();

console.log(list.push(14));
console.log(list.push(20));

console.log(list.push(22));
console.log("Shifted value",list.shift());

console.log("Shifted 2nd value: ",list.shift());

console.log(list);
