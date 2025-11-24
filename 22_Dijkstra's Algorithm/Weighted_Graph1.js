/*

The Object type for weighted graph will be like this:
{
    "A":[{node:"B",weight:4},{node:"C",weight:2}],
    "B":[{node:"A",weight:4},{node:"E",weight:3}],
    "C":[{node:"A",weight:2},{node:"D",weight:2},{node:"F",weight:4}],
}
 */

class Weighted_Graph1{
    constructor(){
        this.adjacencyList={};
    }

    addVertex(vertex){
        if(!this.adjacencyList[vertex]) this.adjacencyList[vertex]=[]; //if there is no value in the adjacency list go there.
    }


    addEdge(vertex1,vertex2,weight){
        this.adjacencyList[vertex1].push({node:vertex2,weight});
        this.adjacencyList[vertex2].push({node:vertex1,weight});
    }

}

let wg=new Weighted_Graph1();
wg.addVertex("A");
wg.addVertex("B");
wg.addVertex("C");
wg.addVertex("D");
wg.addVertex("E");
wg.addVertex("F");
wg.addEdge("A","B",4);
wg.addEdge("A","C",2);
wg.addEdge("B","E",3);
console.log(JSON.stringify(wg, null, 2));


/*
{
  "adjacencyList": {
    "A": [
      {
        "node": "B",
        "weight": 4
      },
      {
        "node": "C",
        "weight": 2
      }
    ],
    "B": [
      {
        "node": "A",
        "weight": 4
      },
      {
        "node": "E",
        "weight": 3
      }
    ],
    "C": [
      {
        "node": "A",
        "weight": 2
      }
    ],
    "D": [],
    "E": [
      {
        "node": "B",
        "weight": 3
      }
    ],
    "F": []
  }
}
PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\22_Dijkstra's Algorithm>
*/