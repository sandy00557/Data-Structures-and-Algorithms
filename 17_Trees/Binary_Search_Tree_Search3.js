/*
Starting at the root
    -Check if there is a root, if not - we're done searching.
    -If there is a root, check if the value of the new node is the value we are looking for.
    If we found it, we're done.
    -If not, check to see if the value is greater than or less than the value of the root.
    -If it is greater 
        *Check to see if there is a node to the right.
            -If there is,move to that node and repeat these steps.
            -If there is not,we're done searching.
    -If it is less
        *Check to see if there is a node to the left.
            -If there is, move to that node and repeat these steps.
            -If there is not,we're done searching.





Big O of BST:
Insertion - O(log n)
Searching - O(log n)
Not guarenteeed!


2*number of nodes: 1 extra step.
4*number of nodes: 2 extra steps.
8*number of nodes: 3 extra steps.
So it will be O(log n)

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








    find(value){
        if(this.root===null) return undefined;
        var current=this.root,found=false;
        while(current && !found){
            if(value<current.value){
                current=current.left;
            }
            else if(value>current.value){
                current=current.right;
            }
            else{
                return true;
            }
        }
        return false;
    }
}


var tree=new BinarySearchTree();
tree.root=new Node(10);
// tree.root.right=new Node(15);
// tree.root.left=new Node(7);
// tree.root.left.right=new Node(9);
console.log(tree.insert(5));
console.log(tree.insert(17));
console.log(tree.insert(11));
console.log(tree.insert(3));
console.log(tree.insert(7))
console.log(tree.insert(1));
console.log(JSON.stringify(tree,null,2));
