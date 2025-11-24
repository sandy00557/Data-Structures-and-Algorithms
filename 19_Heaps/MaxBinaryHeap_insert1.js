//For any child node at index n. It's parent is at index (n-1)/2.

//How to add an insert method.

/*
          41
        /    \d
      39      33
     /  \     /
   18   27  12
To Follow: Add to the end and Bubble up.

Step 1:
-In this add 55
          41
        /    \
      39      33
     /  \     / \
   18   27  12   55


Step 2:Compare 55 with 33. Here 55>33 so bubble it up.
          41
        /    \
      39      55
     /  \     / \
   18   27  12   33

Step 3: Compare with the parent that is 41  and bubble it up.
          55
        /    \
      39      41
     /  \     / \
   18   27  12   33



[41,39,33,18,27,12,55]
 0   1  2  3  4  5  6

 55 should be added in the binary heap.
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


    /*
    Step A — push 55 to end
this.values.push(55) → new array length = 7.

New array:
index: 0  1  2  3   4   5   6
value: 41 39 33 18  27  12  55

The inserted element index idx = this.values.length - 1 = 7 - 1 = 6.
element = this.values[6] = 55.

Step B — first bubbleUp loop iteration
Compute parentIdx = Math.floor((idx - 1) / 2).
idx = 6 → (6 - 1) / 2 = 5 / 2 = 2.5 → Math.floor(2.5) = 2.
parentIdx = 2.
parent = this.values[2] = 33.

Compare: element <= parent → 55 <= 33 → false, so we do swap.
Swap:
this.values[parentIdx] = element → this.values[2] = 55
this.values[idx] = parent → this.values[6] = 33

Array after swap:
index: 0  1  2  3   4   5   6
value: 41 39 55 18  27  12  33
Update idx = parentIdx = 2.

Step C — second bubbleUp loop iteration
Now idx = 2.
Compute parentIdx = Math.floor((2 - 1) / 2):
(2 - 1) / 2 = 1 / 2 = 0.5 → Math.floor(0.5) = 0.
parentIdx = 0.
parent = this.values[0] = 41.

Compare: element <= parent → 55 <= 41 → false, so swap again.
Swap:
this.values[0] = 55
this.values[2] = 41

Array after swap:
index: 0  1  2  3   4   5   6
value: 55 39 41 18  27  12  33

Update idx = parentIdx = 0.

Step D — loop termination
Now idx = 0. The condition while (idx > 0) is false, so the loop ends. The inserted element is at root.

Final array:
[55, 39, 41, 18, 27, 12, 33]
    */







   
}
let heap=new BinaryHeap();
console.log(heap.insert(55));


