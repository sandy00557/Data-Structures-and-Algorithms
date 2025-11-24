//Popping - Removing a ndoe from the end of the linked list.

/*Popping Pseudocode
- If there are no nodes in the list, return undefined.
- Loop through the list until you reach the trail.
- Set the next property of the 2nd last node to be null.
- Set the tail to be the 2nd to last node.
- Decrement the length of the list by 1. 
- Return the value of the node removed.*/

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

}

var list=new SinglyLinkedList();
console.log(list.push("Hello"));
console.log(list.push("Goodbye"));
console.log(list.push("!"));
list.traverse();
console.log("Current value in Pop: ",list.pop());
console.log("Current value in Pop: ",list.pop());
console.log("Current value in Pop: ",list.pop());
console.log("Current value in Pop: ",list.pop());




// list.pop();

/*Internal state before any pop():
head → Node("Hello")
tail → Node("!")
length = 3
Memory chain: Hello → Goodbye → ! → null */


/*
Hello  ->  GoodBye  -> !
current
newtail

Hello  ->  GoodBye  -> !
          current
newtail


Hello  ->  GoodBye  -> !
                     current
           newtail


Remove the current and make the newtail as current tail.
*/


/*
HOW POP WORKS:
1) Starting list state (after your pushes)
You ran:
list.push("Hello");
list.push("Goodbye");
list.push("!");
list.traverse();


Console output from traverse():
Current Value: Hello
Current Value: Goodbye
Current Value: !


Internal state before any pop():
head → Node("Hello")
tail → Node("!")
length = 3
Memory chain: Hello → Goodbye → ! → null

2) Now call list.pop() — what your pop() does
Your pop():
pop(){
  if(!this.head) return undefined;
  var current = this.head;
  var newTail = current;
  while(current.next){
    newTail = current;
    current = current.next;
  }
  this.tail = newTail;
  this.tail.next = null;
  this.length--;
  console.log("Current Value in Pop: "+current.val);
  console.log("NewTail Value: "+newTail.val);
  return current;
}


We’ll trace variables step-by-step.
Before loop
current = head → Node("Hello")
newTail = current → Node("Hello")
Loop condition: while (current.next) — true while current.next is not null.
First iteration
current.next is Node("Goodbye") → truthy, enter loop.
newTail = current → Node("Hello")
current = current.next → Node("Goodbye")

Variables now:
current → Node("Goodbye")
newTail → Node("Hello")

Second iteration
current.next is Node("!") → truthy, enter loop.
newTail = current → Node("Goodbye")
current = current.next → Node("!")

Variables now:
current → Node("!")
newTail → Node("Goodbye")

Third iteration
current.next is null → loop ends.
So the loop finished with:
current = last node = Node("!")
newTail = node before last = Node("Goodbye")

After loop
this.tail = newTail → tail becomes Node("Goodbye")
this.tail.next = null → Goodbye.next set to null (removes link to "!")
this.length-- → length becomes 2
console.log("Current Value in Pop: "+current.val); prints:

Current Value in Pop: !
*/



