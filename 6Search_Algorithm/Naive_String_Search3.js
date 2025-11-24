//naiveSearch("lorie loled","lol") //1 => as lol appears in the string once


function naiveSearch(a,b){
    var count=0;
    for(var i=0;i<a.length;i++){
        for(var j=0;j<b.length;j++){
            if(b[j]!==a[i+j]) break;
            if(j===b.length-1) count++;
        }
    }
    return count;
}

console.log(naiveSearch("lorie loled","lol")); //1 => as lol appears in the string once
/*
l===l ; 0===2
o===o; 1===2 
r!==l; break 


l===a[6+0] ; l===l; 0===2 
o===a[6+1] ; o===o; 1===2
l===a[6+2] ; l===l; 2===2 => count++;
 */
