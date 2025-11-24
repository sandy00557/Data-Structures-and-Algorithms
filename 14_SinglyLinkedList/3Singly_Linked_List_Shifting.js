/*
Shifting = Removing a new node from the beginning of the linked list.
*/


/*
Shifting Pseudocode:
=If there are no nodes, return undefined.
=Store the current head property in a variable.
=Set the head property to be the current head's next property.
=Decrement the length by 1.
=Return the value of the node removed
*/

class Node{
    constructor(val){
        this.val=val;
        this.next=null;
    }
}

class SinglyLinkedList{
    constructor(){
        this.head=null;
        this.tail=null;
        this.length=0;
    }
    push(val){
        var newNode=new Node(val);
        if(!this.head){
            this.head=newNode;
            this.tail=this.head;
        }
        else{
            this.tail.next=newNode;
            this.tail=newNode;
        }
        this.length++;
        return this;
    }


    traverse(){
        var current=this.head;
        while(current){
            console.log("Current Value: "+current.val);
            current=current.next;
        }
    }


    pop(){
        if(!this.head) return undefined;
        var current=this.head; // current will finally hold the value
        var newTail=current;//newtail will finally hold the last value which is before pop that will become tail
        while(current.next){//if current.next is null then it will end the while loop
            newTail=current;
            current=current.next;
        }
        this.tail=newTail;
        this.tail.next=null;
        this.length--;
        console.log("Current Value in Pop: "+current.val);
        console.log("NewTail Value: "+newTail.val);
        if(this.length===0){
            this.head=null;
            this.tail=null;
        }
        return current;

    }


    shift(){
        if(!this.head) return undefined;
        var currentHead=this.head;
        var newhead=this.head.next;
        this.length--;
        if(this.length===0){
            this.tail=null;
        }
        this.head=newhead;
        return currentHead;

    }

    shift(){
        if(!this.head) return undefined;
        var currentHead=this.head;
        this.head=currentHead.next;
        this.length--;
        return currentHead;
    }


}

var list=new SinglyLinkedList();
console.log(list.push("Hello"));
console.log(list.push("Goodbye"));
console.log(list.push("!"));
list.traverse();
// console.log("Current value in Pop: ",list.pop());
// console.log("Current value in Pop: ",list.pop());
// console.log("Current value in Pop: ",list.pop());
// console.log("Current value in Pop: ",list.pop());


console.log("Current value in shift: ",list.shift());
console.log("Current value in shift: ",list.shift());

// console.log("Current value in Pop: ",list.pop());
// console.log("Current value in Pop: ",list.pop());
// console.log("Current value in Pop: ",list.pop());




