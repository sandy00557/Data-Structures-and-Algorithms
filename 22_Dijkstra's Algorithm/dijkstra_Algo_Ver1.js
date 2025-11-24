class PriorityQueue{
    constructor(){
        this.values=[];
    }
    enqueue(val,priority){
        this.values.push({val,priority});
        this.sort();
    };//{ val: "B", priority: 1 }

    dequeue(){
        return this.values.shift();
    }

    sort(){
        this.values.sort((a,b)=>a.priority-b.priority);
    }//this will sort all the values based on the priority


}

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

    Dijkstra(start,finish){
        const nodes=new PriorityQueue();
        const distances={};
        const previous={};
        let path=[] //to return at end
        let smallest;

        for(let vertex in this.adjacencyList){
            if(vertex===start){
                distances[vertex]=0; 
                nodes.enqueue(vertex,0);
                //“Already we have this.adjacencyList, but we are not touching it. Instead, we create another list (nodes) and add vertices with priorities and sort them line by line.”
            }
            else
            {
                distances[vertex]=Infinity;
                nodes.enqueue(vertex,Infinity);
            }
            previous[vertex]=null;
        }
        /*
        After for loop:
        nodes.values=
        [
        { val: "A", priority: 0 },
        { val: "B", priority: Infinity },
        { val: "C", priority: Infinity },
        { val: "D", priority: Infinity },
        { val: "E", priority: Infinity },
        { val: "F", priority: Infinity }
        ]


        distances:

        {
        A: 0,
        B: Infinity,
        C: Infinity,
        D: Infinity,
        E: Infinity,
        F: Infinity
        }


        previous:

        {
        A: null,
        B: null,
        C: null,
        D: null,
        E: null,
        F: null
        }

         */

        while(nodes.values.length){ //there are 6 values in the nodes we can visit till it becomes 0
            smallest=nodes.dequeue().val;//at first iteration smallest="A" remaining all infinity.
            if(smallest===finish){ 

            }
            /*
            for the above if loop
            | Step | smallest | previous[smallest] | Action                    | path after push |
            | ---- | -------- | ------------------ | ------------------------- | --------------- |
            | 1    | E        | "B"                | push("E"), smallest = "B" | ["E"]           |
            | 2    | B        | "A"                | push("B"), smallest = "A" | ["E", "B"]      |
            | 3    | A        | null               | loop stops                | —               |

            break; //we are done


            Now:
            path = ["E", "B"]
            smallest = "A"

            🪄 Final Step — Return
            return path.concat(smallest).reverse();

            ➡ path.concat(smallest) → ["E", "B", "A"]
            ➡ .reverse() → ["A", "B", "E"]

            ✅ Shortest Path: A → B → E
            */


            if(smallest || distances[smallest]!==Infinity){ //at first iteration smallest="A" not null so enter inside this if loop.
                //this.adjacencyList["A"] = [ {node: "B", weight: 4}, {node: "C", weight: 2} ]That means the array for "A" has 2 neighbors → "B" and "C".
                for(let neighbor in this.adjacencyList[smallest]){
                    let nextNode=this.adjacencyList[smallest][neighbor]; //nextNode={node: "B", weight: 4} at first iteration.
                    let candidate=distances[smallest]+nextNode.weight;
                    /*
                    We know from initialization:
                    distances["A"] = 0
                    So:
                    candidate = 0 + 4 = 4
                     */
                    let nextNeighbor=nextNode.node; //nextNeighbor="B"
                    if(candidate<distances[nextNeighbor]){
                        /*
                        Currently distances["B"] = Infinity, so:
                        4 < Infinity ✅ true */
                        //updating new smallest distance to neighbor
                        distances[nextNeighbor]=candidate;
                        //updating previous - How we got to neighbor
                        previous[nextNeighbor]=smallest;
                        //enqueue in priorityqueue with new priority
                        nodes.enqueue(nextNeighbor,candidate);
                        /*
                        Now the priority queue will look like this:
                        [
                        { val: "B", priority: 4 },
                        { val: "C", priority: Infinity },
                        { val: "D", priority: Infinity },
                        { val: "E", priority: Infinity },
                        { val: "F", priority: Infinity }
                        ]
                         */

                    }
                    
                }
            }

        }
        /*
        A
        ├──(4)──> B   → distance = 4, previous[B] = A
        └──(2)──> C   → distance = 2, previous[C] = A

        */
        return path.concat(smallest).reverse();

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