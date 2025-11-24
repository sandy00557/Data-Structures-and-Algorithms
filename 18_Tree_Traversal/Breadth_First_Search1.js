/*
Breadth First Search - Every sibling node will look before we look at a child.

BFS
-Create a queue (this can be an array) and a variable to store the values of nodes visited.
-Place the root node in the queue.
-Loop as long as there is anything in the queue.
    *Dequeue a node from the queue and push the value of the node into the variable that stores the nodes.
    *If there is a left property on the node dequeued - add it to the queue.
    *If there is a right property on the node dequeued - add it to the queue.
-Return the variable that stores the values.


         10
      6      15
    3   8       20

Step 1: Create a queue and a visited empty stacks. now queue=[],visited=[]
Step 2: First start with 10 and now queue=[10] then moved it to visited=[10] and then queue=[]
Step 3: Then [6,15] in queue. Then remove the 6 .
Step 4: Then go to left right of 6 as it is removed. [15,3,8] then visisted=[10,6,15,3,8,20]
*/


class Node{
    constructor(value){
        this.value=value;
        this.left=null;
        this.right=null;
    }
}


class BinarySearchTree{
    constructor(){
        this.root=null;
    }

    insert(value){
        var newNode=new Node(value);
        if(this.root===null){
            this.root=newNode;
            return this;
        }
        else{
            var current=this.root;
            while(true){
                if(value===current.value) return undefined;
                if(value<current.value){
                    if(current.left===null){
                        current.left=newNode;
                        return this;
                    }
                    else{
                        current=current.left;
                    }
                }
                else if(value>current.value){
                    if(current.right===null){
                        current.right=newNode;
                        return this;
                    }
                    else{
                        current=current.right;
                    }
                }
            }
        }
    }
    

    find(value){
        if(this.root===null) return false;
        var current=this.root,found=false; //we're setting the found=false and when we found the value we will make it true.
        while(current && !found){
            if(value<current.value){
                current=current.left;
            }
            else if(value>current.value){
                current=current.right;
            }
            else{
                found=true;
            }
        }
    }

    BFS(){
        var node=this.root,data=[],queue=[];
        if(!node) return data;
        //place the root node in the queue
        queue.push(node);
        //In Javascript [] return true but 0 returns false.
        while(queue.length) //when queue is 0 we should walk out of the while loop
        {
            //when there is something in the queue we are going to remove that for that we are using shift() which will remove from the first.
            node=queue.shift(); //we are pushing from the end and removing from the end.
            data.push(node);// if something left it will be added in the data.
            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);

        }
        return data;

    }

    /*
    How this BFS WORKS?
      10
     /  \
    6    15
   / \     \
  3   8     20

    Start:
queue = [10]
data = []

Iteration 1:
node = queue.shift() → node = 10
record: data.push(10) → data = [10]
enqueue children: 6, 15
queue = [6, 15]

Iteration 2:
node = queue.shift() → node = 6
record: data.push(6) → data = [10, 6]
enqueue children: 3, 8
queue = [15, 3, 8]

Iteration 3:
node = queue.shift() → node = 15
record: data.push(15) → data = [10, 6, 15]
enqueue children: (only right child 20)
queue = [3, 8, 20]

Iteration 4
node = queue.shift() → node = 3
record: data.push(3) → data = [10, 6, 15, 3]
3 has no children
queue = [8, 20]

Iteration 5:
node = queue.shift() → node = 8
record: data.push(8) → data = [10, 6, 15, 3, 8]
8 has no children
queue = [20]

Iteration 6:
node = queue.shift() → node = 20
record: data.push(20) → data = [10, 6, 15, 3, 8, 20]
20 has no children

queue = []




    What will shift do?
    let arr = [10, 6, 15];
    let removed = arr.shift();
    console.log(removed); // 10
    console.log(arr);     // [6, 15]

    */
}


var tree=new BinarySearchTree();
tree.root=new Node(10);
console.log(tree.insert(6));
console.log(tree.insert(15));
console.log(tree.insert(3));
console.log(tree.insert(8));
console.log(tree.insert(20))
// console.log(tree.insert(1));
console.log(JSON.stringify(tree,null,2));
console.log("BFS BASED:",tree.BFS());


