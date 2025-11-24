/*Remove - Remove a node from the Linked List at a specific positon. 


-IF the index is less than zero or greater than the length - return undefined.
-If the index is the same as the length-1,pop.
-If the index is 0,shift.
-Otherwise using the get method, access the node at the index-1.
-Set the next property on that node to be next of the next node.*/


/*Reverse - Reversing the linked list in a place. 

Reverse pseudocode:
-Swap the head and tail.
-Create a variable called next.
-Create a variable called prev.
-Create a variable called node and initialize it to the head property.
-Loop through the list.
-Set next to be the next property on whatever node is 
-Set prev to be the value of the node variable.
-Set the node variable to be the value of the next variable.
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
        if(foundNode){
            foundNode.val=val;
            return true;
        }   
        return false;
    }


    insert(index,val){
        if(index<0 || index>this.length) return false;
        if(index===this.length) return this.push(val); //if we add the value at the last we can make it using push.
         if(index===0) return this.unshift(val); //if we add the value at the first we can use unshift.
        var newNode=new Node(val);
        var prev=this.get(index-1);
        var temp=prev.next; //300
        prev.next=newNode;
        newNode.next=temp;
        this.length++;
        return true;
    }

    remove(index){
        if(index<0 || index>=this.length) return undefined;
        if(index===0) return this.shift();//shift will remove the first node from the list. so if 0 then we can reove the first item
        if(index===this.length-1) return this.pop(); //pop will remove the last element.
        var previousNode=this.get(index-1);
        var removed=previousNode.next;
        previousNode.next=removed.next;
        this.length--;
        return removed;

        /*How will the last if loop work?

        Remove a middle element at index 2, that is node=30
        
        HEAD → [10] → [20] → [30] → [40] → [50] → null
        Indexes:   0      1      2      3      4

        Step 1: get the previous node
        previousNode=20 

        Step 2: Store the node to be removed:
        var removed=previousNode.next; [30]

        Step 3:Get the next node from the removed and link it with the previous:
        20.next=40; now automatically 30 will get disconnected.
*/
    }


    print(){ //this is just to print and check how reversestring works.
        var arr=[];
        var current=this.head;
        while(current){
            arr.push(current.val);
            current=current.next;
        }
        console.log(arr);
    }

    reverse(){
        /*HEAD → [10] → [20] → [30] → [40] → null
        TAIL → [40]
        length = 4
        */
        var node=this.head;
        this.head=this.tail;
        this.tail=node;
        var next;
        var prev=null;
        /*
        var node = this.head;      // node → [10]
        this.head = this.tail;     // head → [40]
        this.tail = node;          // tail → [10]
        var next;                  // undefined for now
        var prev = null;

        the head and tail has shifted. Still the pointers are pointing the same place.
        */
        for(var i=0;i<this.length;i++){
            next=node.next;
            node.next=prev;
            prev=node;
            node=next;
        }

        /*
        Iteration i=0;
        Before: node=10, node.next=20, prev=null
        Execute: next=20; node.next=10
        prev=10
        node=20
        */
        return this;
    }





}

var list=new SinglyLinkedList();
console.log(list.push("Hello"));
console.log(list.push("Goodbye"));
console.log(list.push("!"));
console.log(list.push("HI"));
// console.log(list.traverse());
// console.log("Got INdex",list.get(0));
// console.log("SET Index",list.set(2,60));


// console.log("GOT LIST FOR INDEX 0",list.get(0));





