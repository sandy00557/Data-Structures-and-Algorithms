/*Get - Retrieving a node by it's position in the linked list.

We take a number and traverse the list that many times and then return the item at that index.


for eg: 22  2 77 6  45 76 89
We want 45 which is at 4th position. We can't access directly like list[4]
We want to traverse from start manually like from 22.next->2 so count=1.
2.next->77 count=2, 77.next->6 count=3, 6.next->45 count=4

this is not efficient compared to array when we need to access something based on its position.*/


/*Set - Changing the value of a node based on it's position in the Linked List.

Set pseudocode:
-THis function should accept a value and an index.
-Use your get function to find the specific node.
-If the node is not found,return false.
-If the node is found, set the value of that node to be the value passed to the function and return true.*/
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
        return this;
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
       this.head=newNode;
        }
       this.length++;
       return 
    }

    get(index){
        if(index<0 || index>=this.length) return null;
        var counter=0;
        var current=this.head;
        while(counter!==index){
            current=current.next;
            counter++;
        }
        return current;
    }



    set(index,val){
        var foundNode=this.get(index);
        /*Why do we want to write like this.get instead of simply get?
        ✅ When you write this.get(index)
        ➡️ JavaScript looks for a method named get inside the same class (the same object instance).

        So if you have:
        class SinglyLinkedList {
            get(index) { ... }
            set(index, val) {
            this.get(index); // ✅ looks for 'get' inside THIS class
        }
        }
        Here, this refers to the current linked list object,
        so this.get() correctly calls the get() method defined inside the same class.

        ❌ When you write just get(index)
        ➡️ JavaScript looks for a standalone/global function named get — outside the class.
        But since such a function doesn’t exist in your code,
        you’ll get:
        ReferenceError: get is not defined
        */
        if(foundNode){
            foundNode.val=val;
            return true;
        }   
        return false;
    }





}

var list=new SinglyLinkedList();
console.log(list.push("Hello"));
console.log(list.push("Goodbye"));
console.log(list.push("!"));
console.log(list.push("HI"));
console.log(list.traverse());
console.log("Got INdex",list.get(0));
console.log("SET Index",list.set(2,60));


console.log("GOT LIST FOR INDEX 0",list.get(0));





