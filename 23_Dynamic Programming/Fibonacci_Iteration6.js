//Iteration approach with O(1) space complexity
function fib_table(n){
    if(n<=2) return 1;
    let prev1=1,prev2=1,current;
    for(let i=3;i<=n;i++){
        current=prev1+prev2; //for eg prev1=fib(4)=3 , prev2=fib(3)=2 so current=fib(5)=5
        prev2=prev1;
        prev1=current;
    }
    return current;
}