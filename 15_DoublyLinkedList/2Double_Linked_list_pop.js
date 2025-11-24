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
    // pop(){

    // }
    pop(){
        if(this.length===0) return undefined;
        var oldTail=this.tail;
        if(this.length===1){
            this.head=null;
            this.tail=null;
        } 
        // else{
        //     var newNode=this.tail.prev;
        //     newNode.next=null;
        //     this.tail=newNode;
        //     oldTail.prev=null;
        // } this one is correct but more readable is the below else loop
        else{
            this.tail=oldTail.prev;
            this.tail.next=null;
            oldTail.prev=null;
            
        }
        this.length--;
        return oldTail;
    }

}


var list=new DoublyLinkedList();
// var first=new Node(12);
// first.next=new Node(14);
// first.prev=null;

// console.log(list);

console.log(list.push(14));
console.log(list.push(20));

console.log(list.push(22));
console.log("Popped Node:", list.pop());
console.log("Popped Node:",list.pop());