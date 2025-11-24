//piece of data -val
//reference to next node - next


class Node{
    constructor(val){
        this.val=val;
        this.next=null;
    }
}

// var first=new Node("Hi");
// first.next=new Node("There");
// first.next.next=new Node("how");
// first.next.next.next=new Node("are");
// first.next.next.next.next=new Node("you");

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
}

var list=new SinglyLinkedList();
console.log(list.push("Hello"));
/*
[ "Hello" | next → null ]
 ↑ head
 ↑ tail
length = 1
*/
console.log(list.push("Goodbye"));
/*
this.tail.next=newNode;
The current tail node is "Hello".
We set its .next pointer to reference the new node "Goodbye".

Example 1:
[ "Hello" | next → ] → [ "Goodbye" | next → null ]
 ↑ head
 ↑ old tail

 this.tail = newNode;
[ "Hello" | next → ] → [ "Goodbye" | next → null ]
 ↑ head                    ↑ tail


Example 2:
this.tail.next = newNode;
this.tail = newNode;

Suppose before adding "Goodbye", we have:
head → [ "Hello" | next → null ]
tail → "Hello"

Now we add "Goodbye":

Step 1
this.tail.next = newNode
[ "Hello" | next → "Goodbye" ] → [ "Goodbye" | next → null ]
 ↑ head
 ↑ old tail
✅ The new node is now connected to the list.

Step 2
this.tail = newNode
[ "Hello" | next → "Goodbye" ] → [ "Goodbye" | next → null ]
 ↑ head                        ↑ tail (moved here)



 Case 2️⃣: What if we skip referencing?
Suppose we do this instead:
this.tail = newNode;
and don’t do this.tail.next = newNode.

Then here’s what happens:
Before adding:
[ "Hello" | next → null ]
 ↑ head
 ↑ tail


You create a new node "Goodbye" (disconnected):
newNode → [ "Goodbye" | next → null ]


Now you just reassign:
this.tail = newNode;


Finally the summary is we need to point to the new node from the old tail.then only it will be connected.
*/



