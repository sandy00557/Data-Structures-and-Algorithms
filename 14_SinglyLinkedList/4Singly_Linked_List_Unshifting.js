/*
Unshifting - Adding a new node to the beginning of the linked list.


Unshifting psuedocode:
=This function should accept a value.
=Create a new node using the value passed to the function.
=If there is no head property on the list,set the head and tail to be the newly created node.
=Otherwise set the newly created node's next property to be the current head property on the list.
=Set the head proprty on the list to be that newly created node.
=Increment the length of the list by 1.
=Return the linked list.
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

    unshift(val){
        var newNode=new Node(val);
        if(!this.head){
            this.head=newNode;
            this.tail=this.head;
        }
        else{
        newNode.next=this.head;  
        /*
        Hello is the new value and Hi is the exisiting head.
        Hello    Hi
                 head
        
        Hello.next=Hi ( to make the connection)
        */
       this.head=newNode;
       /*
       Hello     Hi
       head        
       */
        }
       this.length++;
       return;
    }
    /*why we should use else block?
    Start:
this.head = null, this.tail = null

Call 1 → list.unshift(10)
!this.head → true
this.head = newNode(10)
this.tail = this.head


Then you continue outside the if:(no else block)
newNode.next = this.head
this.head = newNode


⚠ Here’s the problem: newNode is the same node as this.head.
So you’re doing:
newNode.next = newNode


which makes the node point to itself!
🧨 Final list after first insert:
10 → (points to itself)
— an infinite loop if you traverse it! */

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




