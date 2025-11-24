/*How to approach a problem?
 - Start with simple example use cases like two positive numbers
 - Progress to more complex examples(usecases)
 - Expore examples with empty inputs 
 - Explore Examplew with Invalid Inputs
 
 
Example Questions:
Write a question which takes in a string and returns count of each character in the string


-Start with simple examples
charCount("aaaa"); {a:4}
charCount("hello"); {h:1,e:1,l:2,o:1}

-Move to complex examples
"my phone number is 18230"

-Example with empty inputs 
charCount




Next Step : Break down the problem 
 function charCount(str){
    //make object to return at end
    //loop over string, for each character
        //if the char is a number/letter AND is a key in object, add one to count
        //if the char is a number/letter AND not in object, add it to object and set value to 1
        //if char is something else (space, period, etc.) don't do anything
    //return object at end
}*/

// function charCount(str){
//     var result={};
//     for(var i=0;i<str.length;i++){
//         var char=str[i].toLowerCase();
//         if(result[char]>0){
//             result[char]++;
//         }
//         else{
//             result[char]=1;
//         }
//     }
// }

// console.log("hi");




const readline = require("readline-sync");

// function charCount(str) {
//   var result = {};
//   for (var i = 0; i < str.length; i++) {
//     var char = str[i].toLowerCase();
//     if (result[char] > 0) {
//       result[char]++;
//     } else {
//       result[char] = 1;
//     }
//   }
//   return result; // added return so we can display result
// }
// const input = readline.question("Enter a string: ");

// const output = charCount(input);
// console.log("Character count:", output);



//code 2
// function charCount(str) {
//   var result = {};
//   for (var i = 0; i < str.length; i++) {
//     var char = str[i].toLowerCase();
//     if(/[a-z0-9]/.test(char)){ // to count only alphanumeric characters
//         if (result[char] > 0) {
//             result[char]++;
//         } else {
//             result[char] = 1;
//         }
//     }
//   }
//   return result; // added return so we can display result
// }
// const input = readline.question("Enter a string: ");

// const output = charCount(input);
// console.log("Character count:", output);





//code 3
// function charCount(str) {
//   var result = {};
//   for (var char of str) {
//     char=char.toLowerCase();
//     if(/[a-z0-9]/.test(char)){ // to count only alphanumeric characters
//         // if (result[char] > 0) {
//         //     result[char]++;
//         // } else {
//         //     result[char] = 1;
//         // }
//         result[char] = ++result[char] || 1;
//     }
//   }
//   return result; // added return so we can display result
// }
// const input = readline.question("Enter a string: ");
// const output = charCount(input);
// console.log("Character count:", output);



//code 4
//regex takes more time to execute so we can avoid it
function charCount(str) {
  var result = {};
  for (var char of str) {
    char=char.toLowerCase();
    if(isAlphaNumeric(char)){ // to count only alphanumeric characters
        // if (result[char] > 0) {
        //     result[char]++;
        // } else {
        //     result[char] = 1;
        // }
        result[char] = ++result[char] || 1;
    }
  }
  return result; // added return so we can display result
}
const input = readline.question("Enter a string: ");
const output = charCount(input);
console.log("Character count:", output);

function isAlphaNumeric(char){
    var code=char.charCodeAt(0); //get ASCII value of char
    if(!(code>47 && code<58) && //numeric(0-9)
    !(code>64 && code<91) && //upper alpha(A-Z)
    !(code>96 && code<123)){
        return false;
    }
    return true;
}



