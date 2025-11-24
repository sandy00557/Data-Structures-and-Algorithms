
/*Merging Arrays Psuedocode
-Create an empty array, take a look at the smallest values in each input array(two counter i and j using while loop)
-(while i and j both haven't hit the end of their respective arrays)
-If the value in the first array is smaller than the value in the second array, push the value in the first array into our results and move on to the next value in the first array (i++)
-If the value in the first array is larger than the value in the second array, push the value in the second array into our results and move on to the next value in the second array (j++)
-Once we exhaust one array, push in all remaining values from the other array
*/


/*
Time Complexity (Best) : O(n log n)
Time Complexity (Average) : O(n log n)
Time Compleixty (Worst) : O(n log n)
Space Complexity: O(n)
What do you mean by best? for eg is the data is almost sorted then we consider it as best.
MergeSort will always be O(n log n) no matter what the data is because we are always dividing the array into halves and then merging them back together. So even if the data is sorted, we still have to go through the process of dividing and merging, which takes O(n log n) time.
*/


/*why it is O(n log n)?
 */



function merge(arr1,arr2){
    var results=[];
    var i=0;
    var j=0;
    while(i<arr1.length  && j<arr2.length ){
        if(arr1[i]<arr2[j]){
            results.push(arr1[i]);
            i++;
        }
        else{
            results.push(arr2[j]);
            j++;
        }
    }
    while(i<arr1.length){
        results.push(arr1[i]);
        i++;
    }
    while(j<arr2.length){
        results.push(arr2[j]);
        j++;
    }

    return results;
} 
// console.log(merge([1,10,50,55,60,65,105],[2,14,99,100]));
// console.log(merge([100],[1,3,5,6,12,21,109]));




/*mergeSort Pseudocode
-Break up the array into halves until you have arrays that are empty or have one element.
-Ibce you have the smaller sorted arrays, merge those arrays with other sorted arrays until you are back at the full length of the array.
-Once the array has been merged back together, return the merged(and sorted!) array. */



function mergeSort(arr){
    if(arr.length<=1) return arr;
    var mid=Math.floor(arr.length/2);
    let left=mergeSort(arr.slice(0,mid));
    let right=mergeSort(arr.slice(mid));
    return merge(left,right);

}
console.log(mergeSort([10,24,76,73,72,1,9]));



/*Initial call
mergeSort([73,72,1,9])


arr.length = 4 → mid = Math.floor(4/2) = 2

Split into:

left = [73, 72]

right = [1, 9]

Next: compute leftSorted = mergeSort([73,72]) first.

1) Left subtree → mergeSort([73,72])

length = 2 → mid = 1

Split:

left = [73]

right = [72]

Compute mergeSort([73]) then mergeSort([72]).

1.1) mergeSort([73])

length = 1 → base case → returns [73]

1.2) mergeSort([72])

length = 1 → base case → returns [72]

1.3) merge [73] and [72]

Call:

merge([73], [72])


Initialize pointers: i = 0, j = 0, results = []

Compare arr1[i] = 73 vs arr2[j] = 72

73 < 72 ? → false

push 72 → results = [72], j = 1

Now j == arr2.length (right exhausted)

Push leftovers from left: push 73 → results = [72,73]

merge returns [72,73]

So leftSorted = [72,73] (returned to the top call).

2) Right subtree → mergeSort([1,9]) (now executed)

length = 2 → mid = 1

Split:

left = [1]

right = [9]

2.1) mergeSort([1])

base case → returns [1]

2.2) mergeSort([9])

base case → returns [9]

2.3) merge [1] and [9]

Call:

merge([1], [9])


i = 0, j = 0, results = []

Compare 1 vs 9: 1 < 9 → push 1, i = 1

i == arr1.length (left exhausted)

Push leftover from right: push 9 → results = [1,9]

merge returns [1,9]

So rightSorted = [1,9].

3) Final merge at top level

Now we have:

leftSorted = [72,73]

rightSorted = [1,9]

Call:

merge([72,73], [1,9])


Detailed comparisons:

i=0 (72), j=0 (1) → 72 < 1? → false → push 1 → results [1], j=1

i=0 (72), j=1 (9) → 72 < 9? → false → push 9 → results [1,9], j=2

j == arr2.length (right exhausted)

Append leftovers from left: push 72, then 73 → results [1,9,72,73]

Final return: [1,9,72,73] */


/*
| Call Level | Function Call           | What Happens                              | Returns      |
| ---------- | ----------------------- | ----------------------------------------- | ------------ |
| 1          | `mergeSort([10,24,76])` | Calls `mergeSort([10])` and `[24,76]`     | `[10,24,76]` |
| 2          | `mergeSort([10])`       | Base case → returns `[10]`                | `[10]`       |
| 2          | `mergeSort([24,76])`    | Calls `[24]` & `[76]`, merges → `[24,76]` | `[24,76]`    |
| 3          | `mergeSort([24])`       | Base case → returns `[24]`                | `[24]`       |
| 3          | `mergeSort([76])`       | Base case → returns `[76]`                | `[76]`       |

 */


/*
Think of recursion like nested boxes or stack frames.
You can only open a new box (recursive call), finish what’s inside, then close it and come back to the previous one.

Let’s trace this part of the program:

Step 1: Top-level
mergeSort([10,24,76,73,72,1,9])


→ splits into [10,24,76] and [73,72,1,9]
→ starts with left = mergeSort([10,24,76])

Now we’re inside that mergeSort([10,24,76]).
At this moment, the outer call (with [73,72,1,9]) is paused.
It won’t start until the left half [10,24,76] is completely sorted and returned.

Step 2: Inside mergeSort([10,24,76])

It splits again:

left = mergeSort([10])
right = mergeSort([24,76])


So it first calls mergeSort([10]).
That immediately returns [10] because of the base case (length <= 1).

Then it proceeds to:

right = mergeSort([24,76])


This is another new recursive call — so the current mergeSort([10,24,76]) is paused again until [24,76] is fully sorted.

Step 3: Inside mergeSort([24,76])

Now this splits into:

left = mergeSort([24])   → returns [24]
right = mergeSort([76])  → returns [76]


Now that both left and right are done, this function finally executes:

return merge([24],[76]);


So we call merge([24],[76]) → [24,76]
That’s how [24,76] gets returned.

Step 4: Return to parent call

Now we’re back in the parent:

mergeSort([10,24,76])


We had:

left = [10]
right = mergeSort([24,76]) // just returned [24,76]


Now both halves are ready, so this line runs:

return merge(left, right);


→ merge([10], [24,76]) → [10,24,76]

So [10,24,76] is now completely sorted and returned to the top-level call.

Step 5: Only now we start the right half [73,72,1,9]

Back to the top-level mergeSort([10,24,76,73,72,1,9]):

left = mergeSort([10,24,76]); // finished, returns [10,24,76]
right = mergeSort([73,72,1,9]); // now this starts


➡️ So the right half doesn’t start until the entire left recursion is done.

⚙️ Why this happens — the call stack rule

JavaScript (and all languages that use recursion) follow a LIFO (Last In, First Out) model for function calls:

A function call (like mergeSort(...)) pauses its execution when it calls another function.

The inner function must finish completely and return before the paused function can continue.

So:

Step	Function	State
1	mergeSort([10,24,76,73,72,1,9])	paused, waiting for left [10,24,76]
2	mergeSort([10,24,76])	paused, waiting for right [24,76]
3	mergeSort([24,76])	paused, waiting for [24] & [76]
4	[24] and [76] return → merge happens → [24,76] returned	
5	parent resumes and merges [10] + [24,76] → [10,24,76] returned	
6	now finally right [73,72,1,9] starts	
 */