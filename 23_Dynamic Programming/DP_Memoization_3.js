/*
Memoization - Storing the results of expensive function calls and returning the cached results when the same inputs occur again 



The function tries to compute fib(n).
If we already computed fib(n) before, return it from memo.
Otherwise, compute fib(n-1) and fib(n-2) (recursively), add them, store the result in memo[n], and return it.
*/

function fib(n,memo={}){
    if(memo[n]!==undefined) return memo[n];
    if(n<=2) return 1;
    var res=fib(n-1,memo)+fib(n-2,memo);
    memo[n]=res;
    return res;

}












/*
Example of memo object 
memo = {
  3: 2,
  4: 3,
  5: 5,
  6: 8,
  7: 13,
  8: 21,
  9: 34,
  10: 55
}
*/

function fib(n,memo={}){
    if(memo[n]!==undefined) return memo[n];
    if(n<=2) return 1;
    const res=fib(n-1,memo)+fib(n-2,memo);
    memo[n]=res;
    return res;
}
/*
| Function | Computed As               | Stored Value | memo After                                            |
| -------- | ------------------------- | ------------ | ----------------------------------------------------- |
| fib(3)   | 1 + 1                     | 2            | {3: 2}                                                |
| fib(4)   | fib(3) + fib(2) = 2 + 1   | 3            | {3: 2, 4: 3}                                          |
| fib(5)   | fib(4) + fib(3) = 3 + 2   | 5            | {3: 2, 4: 3, 5: 5}                                    |
| fib(6)   | fib(5) + fib(4) = 5 + 3   | 8            | {3: 2, 4: 3, 5: 5, 6: 8}                              |
| fib(7)   | fib(6) + fib(5) = 8 + 5   | 13           | {3: 2, 4: 3, 5: 5, 6: 8, 7: 13}                       |
| fib(8)   | fib(7) + fib(6) = 13 + 8  | 21           | {3: 2, 4: 3, 5: 5, 6: 8, 7: 13, 8: 21}                |
| fib(9)   | fib(8) + fib(7) = 21 + 13 | 34           | {3: 2, 4: 3, 5: 5, 6: 8, 7: 13, 8: 21, 9: 34}         |
| fib(10)  | fib(9) + fib(8) = 34 + 21 | 55           | {3: 2, 4: 3, 5: 5, 6: 8, 7: 13, 8: 21, 9: 34, 10: 55} |

*/



console.log(fib(10)); //55

/*
fib(2) and fib(1) are constant time O(1) so ignore it.
Time Complexity before memoization: O(2^n) which is very bad.

*/