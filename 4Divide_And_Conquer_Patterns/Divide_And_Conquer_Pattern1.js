/*[10,20,30,40,50,60],50  => O/P:4 ; 50 is found at the 4th index at the array.


naive appproach:
for(i=0;i<arr.length;i++){
    if(arr[i]===val) return i;
    return -1;
}
    


*/



//Binary Search: O(log n) time complexity
//works only on sorted arrays
//keep dividing the array into halves until you find the value
function search(array,val){
    let min=0;
    let max=array.length-1;

    while(min<=max){
        let middle=Math.floor((min+max)/2);
        let currentElement=array[middle];

        if(currentElement<val){
            min=middle+1;
        }
        else if(currentElement>val){
            max=middle-1;
        }
        else{
            return middle;
        }
    }
}