function pivot(arr,start=0,end=arr.length-1){
    function swap(array,i,j){
        var temp=array[i];
        array[i]=array[j];
        array[j]=temp;
    }
    var pivot=arr[start];
    var swapIdx=start;

    for(var i=start+1;i<=end;i++){
        if(arr[i]<pivot){
            swapIdx++;
            swap(arr,swapIdx,i);
        }
    }
    swap(arr,start,swapIdx);
    return swapIdx;
}
/*arr = [5, 3, 8, 4, 2, 7, 1, 6]
start = 0
end = 7
The function's key points:

pivot = arr[start] → we choose the first element (5).

swapIdx = start → starts at 0.

We scan i from start+1 to end. For each arr[i] < pivot we increment swapIdx and swap arr[swapIdx] with arr[i].

After the loop we swap the pivot (arr[start]) with arr[swapIdx] so the pivot sits in its final position.

The function returns swapIdx (the pivot’s final index).

Now the iteration-by-iteration trace.

Initial state
pivot = 5
swapIdx = 0
arr = [5, 3, 8, 4, 2, 7, 1, 6]
i = 1 → arr[1] = 3
3 < pivot (5) → increment swapIdx to 1, swap arr[1] with arr[1] (no visible change)


swapIdx = 1
arr = [5, 3, 8, 4, 2, 7, 1, 6]
i = 2 → arr[2] = 8
8 < 5? No → do nothing


swapIdx = 1
arr = [5, 3, 8, 4, 2, 7, 1, 6]
i = 3 → arr[3] = 4
4 < 5 → increment swapIdx to 2, swap arr[2] and arr[3] (swap 8 and 4)


swapIdx = 2
arr = [5, 3, 4, 8, 2, 7, 1, 6]
i = 4 → arr[4] = 2
2 < 5 → increment swapIdx to 3, swap arr[3] and arr[4] (swap 8 and 2)


swapIdx = 3
arr = [5, 3, 4, 2, 8, 7, 1, 6]
i = 5 → arr[5] = 7
7 < 5? No → do nothing


swapIdx = 3
arr = [5, 3, 4, 2, 8, 7, 1, 6]
i = 6 → arr[6] = 1
1 < 5 → increment swapIdx to 4, swap arr[4] and arr[6] (swap 8 and 1)


swapIdx = 4
arr = [5, 3, 4, 2, 1, 7, 8, 6]
i = 7 → arr[7] = 6
6 < 5? No → do nothing


swapIdx = 4
arr = [5, 3, 4, 2, 1, 7, 8, 6]
After the loop — place pivot into its correct position by swapping arr[start] and arr[swapIdx] (swap arr[0] and arr[4], i.e. 5 and 1):


swap(arr, 0, 4)
arr = [1, 3, 4, 2, 5, 7, 8, 6]
The function returns swapIdx = 4.

Final result & meaning
Returned pivot index: 4.

Array after partition (pivot now at index 4):


[1, 3, 4, 2, 5, 7, 8, 6]
All elements left of index 4 are < 5 (1,3,4,2).

All elements right of index 4 are >= 5 (7,8,6).
(They are not sorted among themselves — only partitioned around pivot.) */

function quickSort(arr,left=0,right=arr.length-1){
    if(left<right){ //baseCase
    let pivotIndex=pivot(arr,left,right);

    //left
    quickSort(arr,left,pivotIndex-1);

    //right
    quickSort(arr,pivotIndex+1,right);
    }
    return arr;
}

console.log(quickSort([4,6,9,1,2,5,3]));

/*let pivotIndex=pivot([4,6,9,1,2,5,3],0,6)
after Iteration 1 it returns 3(arr[3]=4) 
*/

