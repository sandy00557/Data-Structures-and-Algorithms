/*Helper function:


1)getDigit(num,place) - returns the digit in num at the given place value.
getDigit(83245,0); -> 5
getDigit(12345,1) -> 4


2)digitCount(num) - returns the number of digits in num
digitCount(1)-1
digitCount(314)-3


3)mostDigits(nums) - given an array of numbers, returns the number of digits in the largest number in the list.
mostDigits([1,1,11111,1]) -> 5
mostDigits([1234,56,7]) -> 4
*/

function getDigit(num,i){
    return Math.floor(Math.abs(num)/Math.pow(10,i))%10;
}


function digitCount(num){
    if(num===0) return 1;
    return Math.floor(Math.log10(Math.abs(num)))+1;
}

function mostDigits(nums){
    let maxDigits=0;
    for(let i=0;i<nums.length;i++){
        console.log(digitCount(nums[i]));
        maxDigits=Math.max(maxDigits,digitCount(nums[i]));
    }
    return maxDigits;
}

// console.log(digitCount(21388));

console.log("Most digits: "+mostDigits([1234,56,7]));




/*Radix Sort Psuedocode:
- Define a function that accepts list of numbers.
- Figure out how many digits the largest number has.
-Loop from k=0 upto this largest number of digits.
-For each iteration of th loop: 
    -Create buckets for each digit(0 to 9)
    -Place each number in the corresponding bucket on its kth digit. */

function radixSort(nums){
    let maxDigitCount=mostDigits(nums);
    console.log("Max digits: "+maxDigitCount);
    for(let k=0;k<maxDigitCount;k++){
        let digitBuckets=Array.from({length:10},()=>[]); //create 10 empty arrays. if we do like ()=>["lol"] then ten arrays with lol filled will be available.
        for(let i=0;i<nums.length;i++){
            digitBuckets[getDigit(nums[i],k)].push(nums[i]); 
            /*how this digitbucket correctly sets the value like 23 in the 3rd position?
            let's take number=23 , k=0 
            digitBuckets[getDigit(23,0)].push(23)
            getDigit(23,0) will return 3.
            so digitBuckets[3].push(23) */
        }
        nums=[].concat(...digitBuckets);
        /*digitBuckets is an array of 10 buckets (each bucket is itself an array).
        [].concat(...digitBuckets) flattens one level: it concatenates the contents of bucket0, then bucket1, ..., bucket9 into a single array of numbers 
        — that becomes the new nums. */
        console.log("NUMS: "+nums);;

    }
}

radixSort([23,345,5467,12,2345,9852]);
/*let digitBuckets = Array.from({ length: 10 }, () => []);
This creates 10 inner arrays — just like:


digitBuckets = [ [], [], [], [], [], [], [], [], [], [] ];
So, conceptually:


const allBuckets = digitBuckets;
You just don’t call it allBuckets — the variable name digitBuckets already is that.

🧩 Step 2: Why we do nums = [].concat(...digitBuckets)
After pushing numbers, your digitBuckets might look like this (after one iteration):


digitBuckets = [
  [],        // 0
  [12],      // 1
  [],        // 2
  [23],      // 3
  [2345],    // 4
  [345],     // 5
  [],        // 6
  [5467],    // 7
  [],        // 8
  [9852]     // 9
];
Now, you want to make a single flat array like:


nums = [12, 23, 2345, 345, 5467, 9852]
That’s why you do:


nums = [].concat(...digitBuckets);
Here’s what happens internally:


nums = [].concat(
  [], [12], [], [23], [2345], [345], [], [5467], [], [9852]
);
So concat() merges all of those individual arrays into one flat array.

✅ Output:
nums = [12, 23, 2345, 345, 5467, 9852];
🧠 In short */


/*
let digitBuckets = [
  [],        // 0
  [12],      // 1
  [],        // 2
  [23],      // 3
  [2345],    // 4
  [345],     // 5
  [],        // 6
  [5467],    // 7
  [],        // 8
  [9852]     // 9
];
Now, we want to flatten all the small arrays into one single nums array.

🧪 Case 1: ❌ Without Spread Operator
nums = [].concat(digitBuckets);
console.log(nums);
🧠 What happens internally
digitBuckets itself is an array of arrays.

concat() receives it as one single argument (the outer array).

So it doesn’t go inside and flatten the inner arrays.
✅ Output:
[
  [], [12], [], [23], [2345], [345], [], [5467], [], [9852]
]
👀 This looks exactly like digitBuckets itself!
It’s still nested — not flattened.
Each element is still an array (bucket).

So, next iteration of radix sort will fail — because nums is now an array of arrays instead of numbers. */


/*
| Code                         | What concat sees                         | Output                                          | Type of array |
| ---------------------------- | ---------------------------------------- | ----------------------------------------------- | ------------- |
| `[].concat(digitBuckets)`    | `[[12],[23],[2345],[345],[5467],[9852]]` | `[ [12], [23], [2345], [345], [5467], [9852] ]` | Nested        |
| `[].concat(...digitBuckets)` | `[12],[23],[2345],[345],[5467],[9852]`   | `[12, 23, 2345, 345, 5467, 9852]`               | Flat ✅        |

*/

/*
Time Complexity (Best) - O(nk)
Time Complexity(Average) - O(nk)
Time Complexity(worst) - O(nk)
Space Complexity - O(n+k)
n- length of the array 
k- number of digits(average)

*/



/*Why it is not O(n^2)?
We have two loops:

Outer loop runs maxDigitCount times → depends on number of digits in the largest number.

Inner loop runs nums.length times → depends on number of elements.

🧮 Step 2: Express it mathematically

Let:

n = number of elements

k = number of digits in the largest number (not the same k as loop variable)

Then, the time complexity = O(n × k)

🔍 Step 3: Why it’s not O(n²)

Because:

The inner loop depends on n

The outer loop depends on k, which is not proportional to n

In other words:

Even if n grows to 10⁶, k (number of digits) grows logarithmically, not linearly.

For example:

Largest number	Number of digits (k)
9	1
99	2
999	3
1,000,000	7

So if n = 1,000,000 and k = 7 → O(7n) → O(n) (since constants are ignored) */