/*
[19,44,38,5,47,15]
Selection Sort: It will take the minium element and just swap it with the first element.

Steps:
1) Take 19 and compare it with 44.
- 19 vs 44 -> 19 is smaller, so keep 19 as the minimum but don't swap it.
- 19 vs 38 -> 19 is smaller, still keep 19 as the minimum.
- 19 vs 5 -> 5 is smaller, update minimum to 5.
- 5 vs 47 -> 5 is smaller, keep 5 as minimum.
- 5 vs 15 -> 5 is smaller, keep 5 as minimum.
2) After one full pass, we found that 5 is the minimum element.
So swap 5 with the first element (19).
[5,44,38,19,47,15]
3) Now ignore the first element and repeat the same process for the rest of the array.
[5,15,38,19,47,44]
[5,15,19,38,47,44]
[5,15,19,38,44,47]
[5,15,19,38,44,47] - Sorted Array


PseudoCode:
-Store the first element as the smallest value you've seen so far.
-Compare this item to the next item in the array until you find a smaller number.
-If a smaller number is found, designate that smaller number to be the new minimum and continue until the end of the array.
-If the minimum is not the value (index) you initially began with, swap the two values.
-Repeat this with the next element until the array is sorted.
 */


//approach 1:
// function selectionSort(arr){
//     for(var i=0;i<arr.length;i++){
//         var lowest=i;
//         for(var j=i+1;j<arr.length;j++){
//             console.log("Compare:", arr[j], arr[lowest]);
//             if(arr[j]<arr[lowest]){
//                 lowest=j;
//             }
//         }
//         console.log("Lowest value index:", arr[lowest]);
//         temp=arr[lowest];
//         arr[lowest]=arr[i];
//         arr[i]=temp;
//         console.log("Array after pass:", arr);
//     }
//     return arr;
// }
// console.log(selectionSort([34,22,10,19,17]));

/*what is the drawback in the above approach?
- Even if the lowest value is at the current index, we are still swapping it with itself which is unnecessary.
Example: [10, 22, 34, 19, 17]

Pass 1:
Finds 10 already smallest (index 0)
Still does:
temp = arr[0]; arr[0] = arr[0];
So it swaps the same element with itself — useless swap

Pass 2:
Finds 17 as smallest among [22,34,19,17]
Swaps 17 with 22 → ✅ useful swap

Pass 3, 4, 5:
Similar — sometimes swaps itself unnecessarily
So total: it performs n swaps, even when only a few were needed.
 */




function selectionSort(arr){
    for(var i=0;i<arr.length;i++){
        var lowest=i;
        for(var j=i+1;j<arr.length;j++){
            console.log("Compare:", arr[j], arr[lowest]);
            if(arr[j]<arr[lowest]){
                lowest=j;
            }
        }
        console.log("Lowest value index:", arr[lowest]);
        if(i!==lowest){
            temp=arr[lowest];
        arr[lowest]=arr[i];
        arr[i]=temp;
        }
        console.log("Array after pass:", arr);
    }
    return arr;
}
console.log(selectionSort([34,22,10,19,17]));
//in the approach 2 we are making as if i itself the lowest then dont do swapping which is useless.


/*PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\8Selection_Sorting_Algorithm> node .\Selection_Sorting1.js
Compare: 22 34
Compare: 10 22
Compare: 19 10
Compare: 17 10
Array after pass: [ 10, 22, 34, 19, 17 ]
Compare: 34 22
Compare: 19 22
Compare: 17 19
Array after pass: [ 10, 17, 34, 19, 22 ]
Compare: 19 34
Compare: 22 19
Array after pass: [ 10, 17, 19, 34, 22 ]
Compare: 22 34
Array after pass: [ 10, 17, 19, 22, 34 ]
Array after pass: [ 10, 17, 19, 22, 34 ]
[ 10, 17, 19, 22, 34 ]
PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\8Selection_Sorting_Algorithm> node .\Selection_Sorting1.js
Compare: 22 34
Compare: 10 22
Compare: 19 10
Compare: 17 10
Lowest value index: 10
Array after pass: [ 10, 22, 34, 19, 17 ]
Compare: 34 22
Compare: 19 22
Compare: 17 19
Lowest value index: 17
Array after pass: [ 10, 17, 34, 19, 22 ]
Compare: 19 34
Compare: 22 19
Lowest value index: 19
Array after pass: [ 10, 17, 19, 34, 22 ]
Compare: 22 34
Lowest value index: 22
Array after pass: [ 10, 17, 19, 22, 34 ]
Lowest value index: 34
Array after pass: [ 10, 17, 19, 22, 34 ]
[ 10, 17, 19, 22, 34 ]
PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\8Selection_Sorting_Algorithm>
 */