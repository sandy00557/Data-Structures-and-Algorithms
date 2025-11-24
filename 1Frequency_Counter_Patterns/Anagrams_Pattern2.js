// function same(str1,str2){
// if(str1.length!==str2.length){
//     return false;
// }
// let frequencyCountera={};
// let frequencyCounterb={};

// for(let val of str1){
//     frequencyCountera[val]=(frequencyCountera[val] || 0)+1;
// }
// for(let val of str2){
//     frequencyCounterb[val]=(frequencyCounterb[val] || 0)+1;
// }
// for(let key in frequencyCountera){
//     if(!(key in frequencyCounterb)){
//         return false;
//     }
//     if(frequencyCountera[key]!==frequencyCounterb[key]){
//         return false;
//     }
// }
// return true;
// }

// console.log(same("anagram","nagram"));







function same(str1,str2){
if(str1.length!==str2.length){
    return false;
}
let frequencyCountera={};

for(let val of str1){
    frequencyCountera[val]=(frequencyCountera[val] || 0)+1;
}
// for(let val of str2){
//     frequencyCounterb[val]=(frequencyCounterb[val] || 0)+1;
// }
// for(let key in frequencyCountera){
//     if(!(key in frequencyCounterb)){
//         return false;
//     }
//     if(frequencyCountera[key]!==frequencyCounterb[key]){
//         return false;
//     }
// }


//nagaram
for(let i=0;i<str2.length;i++){
    let letter=str2[i];
    if(!frequencyCountera[letter]){ //if n is not available or n is equal to 0
        return false;
    }
    else {
        frequencyCountera[letter]-=1;
    }
}
return true;
}

console.log(same("anagram","nagaram"));