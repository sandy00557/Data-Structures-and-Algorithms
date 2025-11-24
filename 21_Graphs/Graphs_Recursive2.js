/*
      A
     / \
    B   C
    |    \
    D-----E
     \   /
       F


{
 "A": ["B","C"],
 "B": ["A","D"],
 "C": ["A","E"],
 "D": ["B","E","F"],
 "E": ["C","D","F"],
 "F": ["D","E"]
}

Above is the connection representation of a graph. How will you traverse it?
{
"A":true,
"B":true,
"D":true,
"E":true,
"C":true,
"F":true
}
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
    const adjacencyList=this.adjacencyList;//we will use adjacencyList inside the helper function. But according to javascript scoping rules, we cannot access this.adjacencyList inside the helper function. So we store it in a variable.
    /**
     why do we need both result and visited to keep track of visiting nodes?
     visited just tells you:
    “Which vertices have I already covered?”
    { A: true, B: true, C: true, D: true }


    It’s mainly used for recursion control (prevents infinite loops).
    result tells you:

    “In what order did I cover them?”
    ["A", "B", "D", "C"]
     */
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

    /*
    Type 1 of calling:
    function dfs(vertex) {
        if(!vertex) return null;
        visited[vertex] = true;
        result.push(vertex);
        adjacencyList[vertex].forEach(neighbor => {
        if(!visited[neighbor]) {
            return dfs(neighbor);
        }
    });
    }
    dfs(start);


    Type 2 of calling:
    (function dfs(vertex) { ... })(start);
    */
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