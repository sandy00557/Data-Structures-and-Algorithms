//In a stack push and pop shoud be of constant time.
/*
push pseudocode:
-the function should accept a value.
-Create a new node with that value.
-If there are no nodes in the stack, set the first and last property
to be the newly created node.
-If there is at least one node, create a variable that stores
the current first property on the stack.
-Reset the first property to be the newly created node.
-Set the next property on the node to be the previously created variable.
-Increment the size of the stack by 1.


This push and pop will add from the beginning of the list and pop from the beginning of the list.
So it will be constant time.




POP PSEUDOCODE:
-If there are no nodes in the stack,return null.
-Create a temporary variable to stre the first property on the stack.
-If there is only 1 node, set the first and last property to be null.
-If there is more than one node, set the first property to be the next property on the current first.
-Decrement the size by 1.
-Return the value of the node removed.
*/


//LAST VALUE IN SHOULD BE THE FIRST VALUE TO BE OUT(LIFO).
//!!BELOW PUSH AND POP WILL WORK ON CONSTANT TIME O(1).


class Node_Stack{
    constructor(value){
        this.value=value;
        this.next=null;
    }
}

class Stack{
    constructor(){
        this.first=null;
        this.last=null;
        this.size=0;
    }
    //the below push will add elements at the first.
    push(val){
        let newNode=new Node_Stack(val);
        if(!this.first){
            this.first=newNode;
            this.last=newNode;
        }
        else{
            let temp=this.first;
            this.first=newNode;
            this.first.next=temp;
        }
        return ++this.size;
    }

    // pop(val){
    //     if(!this.first){
    //         return null;
    //     }
    //     else if(this.size===1){
    //         this.first=null;
    //         this.last=null;
    //         return this.size;
    //     }
    //     else{
    //         var temp=this.first.next;
    //     }
    // }


    //!!!the below pop will work on constant time as it removes only from the first and we dont want to iterate till last to remove.
    pop() {
        if (!this.first) return null; // 🛑 Stack empty
        let temp = this.first; // store the current top
        if (this.first === this.last) {
            // only one element
            this.first=null;
            this.last = null;
        }
        else{
            this.first = this.first.next; // move top pointer down
        }
        this.size--;
        return temp.value; // return removed element
    }

}

var list=new Stack();
list.push(4);
console.log(list);
list.push(8);
console.log(list);
list.push(15);
console.log(list);

console.log(list.pop());//15
console.log(list.pop());//8
console.log(list.pop());//4
console.log(list.pop());//null(empty list)

console.log("Final List: "+list);
/*
| Operation | Stack (Top → Bottom) | Returned |
| --------- | -------------------- | -------- |
| push(4)   | [4]                  | -        |
| push(8)   | [8 → 4]              | -        |
| push(15)  | [15 → 8 → 4]         | -        |
| pop()     | removes 15 → [8 → 4] | 15       |
| pop()     | removes 8 → [4]      | 8        |
| pop()     | removes 4 → []       | 4        |
| pop()     | empty → returns null | null     |

*/