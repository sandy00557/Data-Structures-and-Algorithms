/*
What is Sink down?
-The procedure for deleting the root from the heap(effectively extracting the maximum element in a max-heap
or the minium element in a min-heap) and restoring the properties is called down-heap(also known as bubble-down, percolate-down, sift-down,trickle down, heapify-down, cascase-down and extract-min/max);

Structure: [41,39,33,18,27,12]
          41
        /    \
      39      33
     /  \     /
   18   27  12

Step 1: take the max number and remove it  and replace it with the 12
          12
        /    \
      39      33
     /  \     
   18   27  
   41 removed [12,39,33,18,27]

Step 2: Compare 12 with its children(39 greater than 12)
          39
        /    \
      12      33
     /  \     
   18   27  

Step 3: Compare 12 with its children node(27 greater than 12.so swap it)
          39
        /    \
      27      33
     /  \     
   18   12  


*/
class BinaryHeap{
    constructor(){
        this.values=[41,39,33,18,27,12];
    }

    insert(element){
        this.values.push(element);
        this.bubbleUp();

        return this.values;
    }

    //6-1=5/2=2.5 =>Math.floor(2.5) = 2
    bubbleUp(){
        let idx=this.values.length-1;
        const element=this.values[idx];
        // while(true){
        while(idx>0){
            let parentIdx=Math.floor((idx-1)/2);
            let parent=this.values[parentIdx];
            if(element<=parent) break;
            this.values[parentIdx]=element;
            this.values[idx]=parent;
            idx=parentIdx;
        }
    }
}
let heap=new BinaryHeap();
console.log(heap.insert(55));


