function sumRange(num){
    if(num===1) return 1;
    console.log("Num output",num);
    return num+sumRange(num-1);
}
/*
PS C:\Users\santhosh.krishnan\Downloads\Data Structures and Algorithms\5Recursion> node Recursive_2.js
Num output 6
Num output 5
Num output 4
Num output 3
Num output 2
SumRange21 */
console.log("SumRange"+sumRange(6));