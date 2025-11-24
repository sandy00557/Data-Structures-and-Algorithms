/*
      A
     / \
    B   C
    |    \
    D-----E
     \   /
       F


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
   🧩 Iteration 1
Stack before popping: ["A"]
currentVertex = stack.pop() → "A"

Push "A" into result: → ["A"]
Now check neighbors of "A" → [B, C]

For each neighbor:
B → not visited → mark + push → stack = ["B"]
C → not visited → mark + push → stack = ["B", "C"]

State	Value
stack	["B", "C"]
result	["A"]
visited	{ A: true, B: true, C: true }


🧩 Iteration 2
Stack before popping: ["B", "C"]
Pop "C" → currentVertex = "C"
Push "C" into result: → ["A", "C"]

Neighbors of "C" → [A, E]
For each:
A → already visited
E → not visited → mark + push → stack = ["B", "E"]

State	Value
stack	["B", "E"]
result	["A", "C"]
visited	{ A, B, C, E }
   */
}


/*
When to use DFS Iterative vs Recursive?
- Recursive DFS is often more straightforward and easier to implement for simple traversals.
- Iterative DFS is preferred when dealing with very deep graphs to avoid potential stack overflow issues with recursion.
- Both approaches have similar time and space complexities, so the choice often depends on the specific use case and personal preference.

⚡ Summary:
Situation	Recommended
Simpler / educational / small	✅ Recursive DFS
Production / large dataset / high control	✅ Iterative DFS
*/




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