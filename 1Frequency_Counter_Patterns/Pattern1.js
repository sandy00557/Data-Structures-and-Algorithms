/*Write a function called same, which accepts two arrays. The function should return true if every value in the array has it's corresponding values squared in the second array. The frequency of values must be the same. 
same([1,2,3],[4,1,9]) //true
same([1,2,3],[1,9]) //false 
same([1,2,1],[4,4,1])//false(must be same frequency)*/


//naive solution (code 1 => time complexity)
// function same(arr1,arr2){
//     if(arr1.length!==arr2.length){//if the lengths are not same then the frequency will not be same then false
//         return false;
//     }

//     for(let i=0;i<arr1.length;i++){
//         let correctIndex=arr2.indexOf(arr1[i]**2);//finding the index of the square of the element in arr1
//         if(correctIndex===-1){//if the index is -1 means the element is not found
//             return false;
//         }
//         arr2.splice(correctIndex,1);//removing the element from arr2 to handle frequency
//         //for eg:[10,20,30,40] . arr.splice(1,2) remove 2 elements from index 1 then [10,40]
//         return true;
//     }
// }

//above code will have O(n^2) time complexity because of the indexOf method inside the loop
//indexOf method itself is a loop which will loop through the array to find the element so O(n) then splice will also have O(n) so O(2n)=O(n)
//it happens inside for loop so (for loop =O(n) * O(n))=O(n^2)





//SEE PATTERN 2 which is more better
function same(arr1,arr2){
    if(arr1.length!==arr2.length){
        return false;
    }
    let frequencyCounter1={};
    let frequencyCounter2={};
    for(let val of arr1){
        frequencyCounter1[val]=(frequencyCounter1[val] || 0) +1; //freq[9] if already 2 then frequencyCounter1[9]=(2)
    }
    for(let val of arr2){
        frequencyCounter2[val]=(frequencyCounter2[val] || 0)+1;
    }

    for(let key in frequencyCounter1){
        if(!(key**2 in frequencyCounter2)){ //it only runs once per iteration so it will only have O(1) time complexity
            return false;
        }
        if(frequencyCounter2[key**2]!==frequencyCounter1[key]){
            return false;
        }
    }
    console.log(frequencyCounter1);
    console.log(frequencyCounter2);
    return true;
}
console.log(same([1,2,3,2],[9,1,4,4]))//true







