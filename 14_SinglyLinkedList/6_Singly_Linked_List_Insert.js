/*Insert - Adding a node to the Linked List at specific position


Insert pseudocode:
-If the index is less than zero or greater than the length,return false.
-If the index is the same as the length,push a new node to the end of the list.
-If the index is 0, unshift a new node to the start of the list.
-Set the next property on that node to be the new node.
-Increment the length.
-Return true.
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
        // if(index===this.length) return !!this.push(val);
        /*| Version                   | Returns                                 | Type    | Why                                                    |
| ------------------------- | --------------------------------------- | ------- | ------------------------------------------------------ |
| `return this.push(val)`   | Returns the *entire linked list object* | Object  | Because `push()` returns `this`                        |
| `return !!this.push(val)` | Returns `true` or `false`               | Boolean | Because `!!` converts the object to a boolean (`true`) |
 */
        if(index===0) return this.unshift(val); //if we add the value at the first we can use unshift.
        var newNode=new Node(val);
        var preview=this.get(index-1);
        var temp=preview.next; //300
        /*200 205(New value) 300
          we need to get the previous value first that is 200.  */
        preview.next=newNode;
        newNode.next=temp;
        this.length++;
        return true;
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





