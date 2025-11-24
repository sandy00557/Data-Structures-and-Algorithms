/*

1)DFS Preorder 
      10
     /  \
    6    15
   / \     \
  3   8     20

[10,6,3,8,15,20]
Step 1: First come to 10 then go to left side of it(6).
Step 2: After 6 Then go to left of it (3)
Step 3: After that no left node so go to right of it that is 8.
Step 4: Then go to right that is 15 and no left for 15 so go right of it that is 20.


Pseudocode:
-Create a variable to store the values of nodes visited.
-Store the root of the BST in a variable called current.
-Write a helper function which accepts a node.
    *Push the value of the node to the variable that stores the values.
    *If the node has a left property, call the helper function with the left property of the node.
    *If the node has a right property, call the helper function with the right property on the node.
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


    DFS_PreOrder(){
        var data=[];
        // var current=this.root;
        function traverse(node){
            data.push(node.value);
            if(node.left) traverse(node.left);
            if(node.right) traverse(node.right);
        }
        traverse(this.root);
        return data;
    }
    /*
    (1) Visit the node itself  
    (2) Traverse its left subtree  
    (3) Traverse its right subtree


    | Step | Current Node | Action         | Data Array            |
    | ---- | ------------ | -------------- | --------------------- |
    | 1    | 10           | Visit Root     | [10]                  |
    | 2    | 6            | Go Left of 10  | [10, 6]               |
    | 3    | 3            | Go Left of 6   | [10, 6, 3]            |
    | 4    | 8            | Go Right of 6  | [10, 6, 3, 8]         |
    | 5    | 15           | Go Right of 10 | [10, 6, 3, 8, 15]     |
    | 6    | 20           | Go Right of 15 | [10, 6, 3, 8, 15, 20] |


    */


    DFS_InOrder(){
        var data=[];
        function traverse(node){
            if(node.left) traverse(node.left);
            data.push(node.value);
            if(node.right) traverse(node.right);

        }
        traverse(this.root);
        return data;

        /*
        InOrder rule:
traverse left subtree
visit node (push value)
traverse right subtree

We'll trace the recursive DFS_InOrder() you already have. I’ll show the call sequence, the recursion stack (which function calls are active), and the data array at each important step.
Start
Call: traverse(10)
data = []
Call stack (top → bottom): traverse(10)

1) Go left from 10
Call: traverse(6)
data = []
Call stack: traverse(6) → traverse(10)

2) Go left from 6
Call: traverse(3)
data = []
Call stack: traverse(3) → traverse(6) → traverse(10)
Node 3 has no left child → proceed to visit 3
data.push(3) → data = [3]
Node 3 has no right child → return from traverse(3)
Call stack after return: traverse(6) → traverse(10)

3) Back at 6 — visit 6
Now at traverse(6) (left subtree already done)
data.push(6) → data = [3, 6]
Then go right from 6 → traverse(8)
Call stack: traverse(8) → traverse(6) → traverse(10)

4) At 8
8 has no left → visit 8
data.push(8) → data = [3, 6, 8]
8 has no right → return
Call stack after return: traverse(6) → traverse(10)
Return from traverse(6) (both children processed)
Call stack: traverse(10)

5) Back at 10 — visit 10
Left subtree of 10 done → now data.push(10) → data = [3, 6, 8, 10]
Then go right → traverse(15)
Call stack: traverse(15) → traverse(10)

6) At 15
15 has no left → visit 15
data.push(15) → data = [3, 6, 8, 10, 15]
Then go right → traverse(20)
Call stack: traverse(20) → traverse(15) → traverse(10)

7) At 20
20 has no left → visit 20
data.push(20) → data = [3, 6, 8, 10, 15, 20]
20 has no right → return
Return back up (traverse(15) → traverse(10)) and finally return from traverse(10) — recursion finished.

Final result
InOrder traversal:
[3, 6, 8, 10, 15, 20]
Note: Because this tree is a Binary Search Tree (BST) — left < root < right — the InOrder traversal returns the node values in ascending sorted order. That’s a common and useful property of InOrder on BSTs.
        */
    }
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
console.log("DFS PREORDER BASED: ",tree.DFS_PreOrder()); //DFS PREORDER BASED:  [ 10, 6, 3, 8, 15, 20 ]


