/*
Node 
-val
-next
-prev

DoublyLinkedList 
-head
-tail
-length

*/

/*Push - Adding a node to the end of the Doubly Linked List */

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
        /*else{
            var temp=this.tail;
            this.tail=newNode;
            this.tail.prev=temp;
        }
        [14] (next → null)
        [20] (prev → [14])
        Above is the problem arised
        */
        else{
            this.tail.next=newNode;
            newNode.prev=this.tail;
            this.tail=newNode;
            //head → [14] ⇄ [20] ← tail

        }
        this.length++;
        return this;
    }

}


var list=new DoublyLinkedList();
// var first=new Node(12);
// first.next=new Node(14);
// first.prev=null;

// console.log(list);

console.log(list.push(14));
console.log(list.push(20));