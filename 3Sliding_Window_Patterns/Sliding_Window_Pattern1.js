/*
[10,30,40,50,20,90,20]
k=3
find the maxSum of k consecutive elements in the array 
here [50,20,90] =160 is the best pair.

But how can we find it?
Approach 1: naive approach 
We will create a nested loop 
for(i=0;i<arr.length-k+1;i++){
    for(j=i+1;j<i+k;j++){
    }
} //it will traverse the array in O(n^2) time complexity

Approach 2: sliding window pattern
This pattern involves creating a window which can either be an array or number from one position to another.
for(i=0;i<k;i++){
} //[10,30,40]=80 till now this is the maxSum

Then we will slide the window forward by one position that is [30,40,50]=120
We will keep doing this till we reach the end of the array.
 */
function maxSubarraySum(arr,k){
    if(arr.length<k) return null;

    let maxSum=0;
    let tempSum=0;

    //it will store the values of the maximum sum of k consecutive elements
    for(let i=0;i<k;i++){
        maxSum+=arr[i];
    }

    tempSum=maxSum; //[10,30,40]=80

    //sliding window technique 
    // [10,30,40,50,20,90,20]
    //our goal is to keep adding the next element and removing the first element of the previous window
    // [10,30,40] => [30,40,50] => [40,50,20] => [50,20,90] => [20,90,20]
    /*first iteration: k=3 
    so i=3; tempSum=80-arr[3-3]+arr[3] ; so tempSum=80-10+50 =120 ; 120>80 so maxSum=120
    second iteration: i=4; tempSum= 120-arr[4-3]+arr[4] ; tempSum=120-30+20 ; tempSum=110*/
    for(let i=k;i<arr.length;i++){
        tempSum=tempSum - arr[i-k] + arr[i];
        maxSum=Math.max(maxSum,tempSum);
    }
    return maxSum;


}