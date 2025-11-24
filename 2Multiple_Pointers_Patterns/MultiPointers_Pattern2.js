/*Below code is a multipointer pattern.
This pattern uses two (or more) variables that move through a sorted data structure (usually an array) at different speeds or directions to:
Find pairs or unique elements
 */


//this code is only for counting unique elements not for returning the unique values. 
function countUniqueValues(arr) {
    var i=0;
    if(arr.length===0) return 0;
    for(var j=1;j<arr.length;j++){
        if(arr[i]!==arr[j]){
            i++;
            arr[i]=arr[j];

        }
    }
    return i+1;
}
console.log(countUniqueValues([1,1,1,1,1,2])); //2 [1,2]
//if we return array it will be [ 1, 2, 1, 1, 1, 2 ]

// [1,2,3,4,5,6,7,6,6,7] = 7 [1,2,3,4,5,6,7]

//[1,2,2,3,4,5,6,7,6,6,7] = 7 [1,2,3,4,5,6,7]