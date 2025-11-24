/*
🧩 What is a Priority Queue?
A Priority Queue is like a normal queue, but with priorities attached to each element.
In a normal queue, the first element added is the first one removed (FIFO: First In First Out).
In a priority queue, the element with the highest priority (usually the lowest priority number) gets removed first — not necessarily the one that came first.

💡 Real-life Example — Emergency Room:
Imagine patients arriving at an emergency room:

Patient	Condition	Priority
A	Common Cold	     5
B	Gunshot Wound	 1
C	High Fever	     4
D	Broken Arm	     2
E	Glass in Foot	 3

Even though patient A came first, patient B (Gunshot Wound) must be treated first because it’s more serious (priority 1).
That’s exactly what this data structure models.

🏗️ How It’s Implemented Internally
A priority queue is commonly built using a Min Binary Heap,
because it efficiently keeps the smallest priority number (highest priority) at the top/root.

This makes:
Insertion (enqueue) → O(log n)
Removal (dequeue) → O(log n)
*/

class Node{
    constructor(val,priority){
        this.val=val;
        this.priority=priority;
    }
}

class PriorityQueue_updated3{
    constructor(){
        this.values=[];
    }
    enqueue(val,priority){//it is an custom method so we can insert anywhere we want.
        let newNode=new Node(val,priority);
        this.values.push(newNode);
        this.bubbleUp();
    }
    bubbleUp(){
        let idx=this.values.length-1;
        const element=this.values[idx];
        while(idx>0){
            let parentIdx=Math.floor((idx-1)/2);
            let parent=this.values[parentIdx];
            if(element.priority>=parent.priority) break; //as the low priority will be considered first and high priority will be ignored.
            this.values[parentIdx]=element;
            this.values[idx]=parent;
            idx=parentIdx;
        }
    }//✅ This ensures the smallest priority stays at the top (root).


    //Before dequeue and sinkdown structure of the heap.
    /*
                (1) Gunshot Wound [B]
                 /               \
        (2) Broken Arm [D]   (4) High Fever [C]
           /          \
(5) Common Cold [A]   (3) Glass in Foot [E]
Array=[1,2,4,5,3]


    After Dequeue and SinkDown.
                (2) Broken Arm
                /             \
        (3) Glass in Foot   (4) High Fever
         /
    (5) Common Cold
    Array=[2,3,4,5]

    */
    dequeue(){
        const min=this.values[0]; //Gun Shot
        const end=this.values.pop();//Glass in Foot.
        if(this.values.length>0){
            this.values[0]=end;
            this.sinkDown();
        }
        return min;
    }


    sinkDown(){
        let idx=0;
        const length=this.values.length;
        const element=this.values[0];
        while(true){
            let leftChildIdx=2*idx+1;
            let rightChildIdx=2*idx+2;
            let leftChild,rightChild;
            let swap = null;
            if(leftChildIdx<length){
                leftChild=this.values[leftChildIdx];
                if(leftChild.priority<element.priority){ //if(2<3) in priority base
                    swap=leftChildIdx; 

                }
            }
            if(rightChildIdx<length){
                rightChild=this.values[rightChildIdx];
                if((swap===null && rightChild.priority<element.priority) || 
            (swap!==null && rightChild.priority<leftChild.priority)){
                    swap=rightChildIdx;
                }
            }
            if(swap===null) break;
            this.values[idx]=this.values[swap];
            this.values[swap]=element;
            idx=swap;
        }

    }



}
let PQ=new PriorityQueue_updated3();
PQ.enqueue("common cold",5);
PQ.enqueue("gunshot wound", 1); 
PQ.enqueue("high fever",4); 
PQ.enqueue("broken arm",2);
PQ.enqueue("glass in foot",3);
PQ.dequeue();
console.log(PQ);

/*
node PriorityQueues_updated3.js
PriorityQueue_updated3 {
  values: [
    Node { val: 'gunshot wound', priority: 1 },
    Node { val: 'broken arm', priority: 2 },
    Node { val: 'high fever', priority: 4 },
    Node { val: 'common cold', priority: 5 },
    Node { val: 'glass in foot', priority: 3 }
  ]
}
PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\19_Heaps> node PriorityQueues_updated3.js
PriorityQueue_updated3 {
  values: [
    Node { val: 'broken arm', priority: 2 },
    Node { val: 'glass in foot', priority: 3 },
    Node { val: 'high fever', priority: 4 },
    Node { val: 'common cold', priority: 5 }
  ]
}
*/