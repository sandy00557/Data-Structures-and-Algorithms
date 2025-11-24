function collectOddValues(arr){
    let result=[];

    function helper(helperInput){
        if(helperInput.length===0){
            return; //base case
        }

        if(helperInput[0]%2!==0){
            result.push(helperInput[0]);
        }

        helper(helperInput.slice(1));//it will return removing the first element and return the remaining elements whole as an array. for eg:[2,3,4] after slice [3,4]
    }
    helper(arr);
    return result;
}
collectOddValues([1,2,3,4,5,6,7,8,9]); // [1,3,5,7,9]


//inner function helper finally moves to base case and get out then finally returns the result.


//above why we are using helper function? as we need to store the result somewhere and we use it in one recursive function then the result array will become empty again and again when the function is called recursively. so to avoid that we use helper function which has access to result array defined in outer function.



//another approach is to use pure recursion without helper function
//the function itself is totally self contained and does not rely on any external variables or state.
function collectOddValues2(arr){
    let newArr=[];
    if(arr.length===0){
        return newArr;
    }
    if(arr[0]%2!==0){
        newArr.push(arr[0]);
    }

    newArr=newArr.concat(collectOddValues2(arr.slice(1)));
    return newArr;
}

collectOddValues2([1,2,3,4,5]);
// [1].concat(collectOddValues2([2,3,4,5]))
     //[].concat(collectOddValues2([3,4,5]))
           //[3].concat(collectOddValues2([4,5]))
                    //[].concat(collectOddValues2([5]))
                            //[5].concat(collectOddValues2([]))
                                //[]  => returns []


//
/*
[1].concat([3,5]) => [1,3,5]
[].concat(collectOddValues2([2,3,4,5])) => [].concat([3,5]) => [3,5]
[3].concat(collectOddValues2([4,5])) => [3].concat([5]) => [3,5]
[].concat(collectOddValues2([])) => [].concat([5])=>[5]
[5].concat([]) => [5]*/