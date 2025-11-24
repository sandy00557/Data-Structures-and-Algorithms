/*


      A
     / \
    B   E
    |\ / \
    C--D--F
        

The traverse will be:
Start from A and traverse its neighbors B and E.
Then from B, traverse C and D.
From E, traverse D and F.


*/


class Graph{
    constructor(){
        this.adjacencyList={};
    }

    addVertex(vertex){
        if(!this.adjacencyList[vertex]) this.adjacencyList[vertex]=[]; //if there is no value in the adjacency list go there.
    }

    addEdge(v1,v2){
        this.adjacencyList[v1].push(v2);
        this.adjacencyList[v2].push(v1);
    }

   removeEdge(vertex1,vertex2){
    this.adjacencyList[vertex1]=this.adjacencyList[vertex1].filter(
        v=> v!==vertex2
    );
    this.adjacencyList[vertex2]=this.adjacencyList[vertex2].filter(
        v=> v!==vertex1
    );
   }

   removeVertex(vertex){
    //A:["B","C"] B:["A","C"] C:["A","B"] I want to remove Vertex B
    while(this.adjacencyList[vertex].length){ //B length 2
        const adjacentVertex=this.adjacencyList[vertex].pop();//pop will remove C for first iteration so B will be B:["A"] and adjacentVertex=C
        this.removeEdge(vertex,adjacentVertex); //this.removeEdge("B","C") will remove B from C so C:["A","B"] becomes C:["A"]
    }
    //after two iterations B will be [] so we exit the loop
    delete this.adjacencyList[vertex]; //finally delete B key from the adjacency list

   }



   depthFirstRecursive(start){
    const result=[];//to store the result of traversal
    const visited={};//to keep track of visited nodes

    (function dfs(vertex){
        if(!vertex) return null;
        visited[vertex]=true;
        result.push(vertex);
        adjacencyList[vertex].forEach(neighbor=>{
            if(!visited[neighbor]){
                return dfs(neighbor);
            }
        })
    })(start);
    return result;
   }


   depthFirstIterative(start){
    const stack=[start];
    const result=[];
    const visited={};
    //Note: Stack acts LIFO (Last In First Out), so "C" (pushed last) will be processed next.
    while(stack.length){
        const currentIndex=stack.pop();
        visited[currentIndex]=true;
        result.push(currentIndex);
        this.adjacencyList[currentIndex].forEach(neighbor=>{
            if(!visited[neighbor]){
                visited[neighbor]=true;
                stack.push(neighbor);
            }
        })
    }
   }


   /*
   Difference between BFS and DFS iterative:
   BFS follows FIFO (First In First Out) while DFS follows LIFO (Last In First Out).
    | Feature         | DFS (Iterative)                | BFS                               |
    | --------------- | ------------------------------ | --------------------------------- |
    | Uses            | `stack.push()` + `stack.pop()` | `queue.push()` + `queue.shift()`  |
    | Search style    | Depth-first                    | Breadth-first                     |
    | Level awareness | No (dives deep)                | Yes (level by level)              |
    | Memory          | Small (narrow, deep)           | Can grow wide (stores full level) |

   */


   breadthFirstTraversal(start){
    const queue=[start];
    const result=[];
    const visited={};
    visited[start]=true;

    while(queue.length){
        const currentVertex=queue.shift();
        result.push(currentVertex);
        this.adjacencyList[currentVertex].forEach(neighbor=>{
            if(!visited[neighbor]){
                visited[neighbor]=true;
                queue.push(neighbor);
            }
        })
    }
    return result;
   }

}

let g=new Graph();
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addVertex("E");
g.addVertex("F");

g.addEdge("A","B");
g.addEdge("A","C");
g.addEdge("B","D");
g.addEdge("C","E");
g.addEdge("D","E");
g.addEdge("D","F");
g.addEdge("E","F");

g.depthFirstRecursive("A");