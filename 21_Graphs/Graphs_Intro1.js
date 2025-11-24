class Graph{
    constructor(){
        this.adjacencyList={};
    }



    /*
    What will this addVertex actually do?
    ensure the vertex exists in the adjacency list and initialize it with an empty array (no neighbors yet).
    Start: this.adjacencyList = {}

    Operation: g.addVertex("A")
    Step A: check if (!this.adjacencyList["A"]) → true (no "A" key).
    Step B: create this.adjacencyList["A"] = [].
    Snapshot after g.addVertex("A"):
    adjacencyList:
    {
        A: []
    }
    
    if we call g.addVertex("A") again:
    Step A: check if (!this.adjacencyList["A"]) → false (key "A" exists).
    Step B: do nothing (no duplicate entry).
    Complexity: O(1) average (object property lookup and assignment).
     */
    addVertex(vertex){
        if(!this.adjacencyList[vertex]) this.adjacencyList[vertex]=[]; //if there is no value in the adjacency list go there.
    }


    /*
    Purpose: create an undirected edge between v1 and v2 by adding each to the other’s neighbor array.
    Important precondition: both v1 and v2 must already exist as keys in adjacencyList. If not, you'll get an error.
    Example sequence:
    Initial (after adding A, B, C):
    {
        A: [],
        B: [],
        C: []
    }

    Call: g.addEdge("A", "B")
    Step 1: this.adjacencyList["A"].push("B")
    adjacencyList["A"] is [] → becomes ["B"].

    Step 2: this.adjacencyList["B"].push("A")
    adjacencyList["B"] is [] → becomes ["A"].

    Snapshot:
    {
    A: ["B"],
    B: ["A"],
    C: []
    }

    ASCII graph:
    A — B — C

    Why two pushes?
    Because the graph is undirected: an edge A—B means A has neighbor B and B has neighbor A. So we must update both adjacency lists.
    Complexity: each .push() is O(1) amortized, so addEdge is O(1) overall.
    */
    addEdge(v1,v2){
        this.adjacencyList[v1].push(v2);
        this.adjacencyList[v2].push(v1);
    }


    /*
    {
        "Tokyo":["Dallas"],
        "Dallas":["Tokyo","Aspen","Hong Kong"],
        "Aspen":["Dallas"]
    } 
    g.removeEdge("Tokyo","Dallas");


    {
        "Tokyo":[],
        "Dallas":["Aspen","Hong Kong"],
        "Aspen":["Dallas"]
    }
    */
   //removing connection between two vertices/nodes
   removeEdge(vertex1,vertex2){
    this.adjacencyList[vertex1]=this.adjacencyList[vertex1].filter(
        v=> v!==vertex2
    );
    this.adjacencyList[vertex2]=this.adjacencyList[vertex2].filter(
        v=> v!==vertex1
    );
   }


   //removing a vertex and all edges associated with it
   /*
   {
    "Tokyo":["Dallas","Hong Kong"],
    "Dallas":["Tokyo","Aspen","Hong Kong"],
    "Aspen":["Dallas"],
    "Hong Kong":["Tokyo","Dallas"]
   }

   g.removeVertex("Hong Kong");
   {
    "Tokyo":["Dallas"],
    "Dallas":["Tokyo","Aspen"],
    "Aspen":["Dallas"]
   }
   */

   removeVertex(vertex){
    //A:["B","C"] B:["A","C"] C:["A","B"] I want to remove Vertex B
    while(this.adjacencyList[vertex].length){ //B length 2
        const adjacentVertex=this.adjacencyList[vertex].pop();//pop will remove C for first iteration so B will be B:["A"] and adjacentVertex=C
        this.removeEdge(vertex,adjacentVertex); //this.removeEdge("B","C") will remove B from C so C:["A","B"] becomes C:["A"]
    }
    //after two iterations B will be [] so we exit the loop
    delete this.adjacencyList[vertex]; //finally delete B key from the adjacency list

   }
}




let g=new Graph();
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
console.log(g.adjacencyList);//{ A: [], B: [], C: [] }
console.log(g.adjacencyList["D"].push("Hello"));