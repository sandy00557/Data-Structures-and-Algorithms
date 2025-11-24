/*Bubble Sort - A sorting algorithm where the largest values bubble up to the top. 


Bubble Sort PsuedoCode:
-Start looping from with a variable called i the end of the array towards the beginning.
-Start an inner loop with a variable called j from the beginning until i-1.
-If arr[j] is greater than arr[j+1], swap those two values.
-At the end, return the sorted array.*/



//approach 1: Normal approach
// function bubbleSort(arr){
//     for(var i=0;i<arr.length;i++){
//         for(var j=0;j<arr.length;j++){
//             console.log(arr,arr[j],arr[j+1]);
//             if(arr[j]>arr[j+1]){
//                 var temp=arr[j];
//                 arr[j]=arr[j+1];
//                 arr[j+1]=temp;
//             }
//         }
//     }
//     return arr;
// }
// console.log(bubbleSort([5,3,8,4,2]));

/*
PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\7Sorting_Algorithm> node .\Bubble_Sorting2.js
[ 5, 3, 8, 4, 2 ] 5 3
[ 3, 5, 8, 4, 2 ] 5 8
[ 3, 5, 8, 4, 2 ] 8 4
[ 3, 5, 4, 8, 2 ] 8 2
[ 3, 5, 4, 2, 8 ] 8 undefined
[ 3, 5, 4, 2, 8 ] 3 5
[ 3, 5, 4, 2, 8 ] 5 4
[ 3, 4, 5, 2, 8 ] 5 2
[ 3, 4, 2, 5, 8 ] 5 8
[ 3, 4, 2, 5, 8 ] 8 undefined
[ 3, 4, 2, 5, 8 ] 3 4
[ 3, 4, 2, 5, 8 ] 4 2
[ 3, 2, 4, 5, 8 ] 4 5
[ 3, 2, 4, 5, 8 ] 5 8
[ 3, 2, 4, 5, 8 ] 8 undefined
[ 3, 2, 4, 5, 8 ] 3 2
[ 2, 3, 4, 5, 8 ] 3 4
[ 2, 3, 4, 5, 8 ] 4 5
[ 2, 3, 4, 5, 8 ] 5 8
[ 2, 3, 4, 5, 8 ] 8 undefined
[ 2, 3, 4, 5, 8 ] 2 3
[ 2, 3, 4, 5, 8 ] 3 4
[ 2, 3, 4, 5, 8 ] 4 5
[ 2, 3, 4, 5, 8 ] 5 8
[ 2, 3, 4, 5, 8 ] 8 undefined
[ 2, 3, 4, 5, 8 ]
PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\7Sorting_Algorithm> 
*/





//approach 2: Optimized approach
//In the second approach we are reducing one by one at the end of the array as the largest value will be at the end after each iteration.
/*
Bubble Sort PsuedoCode:
-Start looping from with a variable called i the end of the array towards the beginning.
-Start an inner loop with a variable called j from the beginning until i-1.
-If arr[j] is greater than arr[j+1], swap those two values.
-At the end, return the sorted array. */


// function bubbleSort(arr){
//     for(var i=arr.length;i>0;i--){
//         console.log("Arr length"+arr.length,arr[i]);
//         for(var j=0;j<i-1;j++){
//             console.log(arr,arr[j],arr[j+1]);
//             if(arr[j]>arr[j+1]){
//                 var temp=arr[j];
//                 arr[j]=arr[j+1];
//                 arr[j+1]=temp;
//             }
//         }
//     }
//     return arr;
// }

// console.log(bubbleSort([5,3,8,4,2]));


/*
Arr length5 undefined
[ 5, 3, 8, 4, 2 ] 5 3
[ 3, 5, 8, 4, 2 ] 5 8
[ 3, 5, 8, 4, 2 ] 8 4
[ 3, 5, 4, 8, 2 ] 8 2
Arr length5 8
[ 3, 5, 4, 2, 8 ] 3 5
[ 3, 5, 4, 2, 8 ] 5 4
[ 3, 4, 5, 2, 8 ] 5 2
Arr length5 5
[ 3, 4, 2, 5, 8 ] 3 4
[ 3, 4, 2, 5, 8 ] 4 2
Arr length5 4
[ 3, 2, 4, 5, 8 ] 3 2
Arr length5 3
[ 2, 3, 4, 5, 8 ]
*/





//approach 3: more optimized approach
//we are going to make a variable called no swaps. If it is true, there are no swaps and we're going to break out of the loop.
function bubbleSort(arr){
    var noSwaps;
    for(var i=arr.length;i>0;i--){
        console.log(`🔁 Pass ${arr.length - i + 1}`);

        noSwaps=true;
        for(var j=0;j<i-1;j++){
             console.log("Compare:", arr[j], arr[j+1]);
            if(arr[j]>arr[j+1]){
                var temp=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
                noSwaps=false;
            }
        }
        console.log("Array after pass:", arr);
        if(noSwaps) break;
    }
    return arr;
}

console.log("✅ Final sorted:", bubbleSort([1,2,3,4,5,6,7,8]));


/*✅ Step-by-step verification for [8,1,2,3,4,5,6,7]
Step 1:
“Initially noSwaps will be true.”
✅ Correct.
We set it to true before the inner loop begins for each outer loop iteration:

noSwaps = true;

That means, for this outer loop pass, we assume the array might already be sorted — unless we detect a swap.

Step 2:

“If there is any one sort happens noSwaps will become false…”
✅ Exactly right.
Whenever we perform a swap, we set:

noSwaps = false;


which means — “No, it wasn’t sorted; we had to make some changes.”

Then, after the first iteration, we indeed get:

[1,2,3,4,5,6,7,8]


🎯 That’s the array now fully sorted after one outer loop.

Step 3:

“After that noSwaps will again become true and move to the for loop but it will not satisfy the if loop so no swaps will become false at any position so it will be true forever.”

✅ You’re almost right here, just one small wording fix 👇

On the second outer loop, noSwaps is again initialized to true.

The inner loop runs again — but since the array is already sorted,
the condition if (arr[j] > arr[j+1]) never becomes true.

Therefore, no swap happens, and noSwaps stays true through the entire pass.

Step 4:

“So it will move to ‘if(noSwaps) break;’ and breaks the loop and returns the array.”

✅ Exactly correct ✅
Since no swaps occurred, this condition:

if (noSwaps) break;


means — “Everything is already sorted; stop looping early.”
So it breaks out of the loop and returns the sorted array. */
