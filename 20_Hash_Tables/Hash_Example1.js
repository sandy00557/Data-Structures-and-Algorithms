/*
Your hash function (using ASCII values) could give you huge totals:
"Santhosh" → 834
"email" → 512
"phone" → 565
But your array has only 10 slots (0–9).
If you try to use 834 or 512 as direct indices, 🚫 you’ll go out of array bounds.





A hash function is used to convert a key (like "name", "email", "id") into a numeric index that tells where to store that data in memory (inside an array).
For example:
hash("name", 10)  // might return 7

This means: “Store the value associated with the key 'name' at index 7 in an array of length 10.”
So a hash function:
Always returns a number.
The number must be within array limits (0 to arrayLen - 1).
Should give even distribution for different keys (to avoid collisions).



The maximum length of the array is 10
console.log(hash("apple", 10));
console.log(hash("banana", 10));
Let’s say output is:
2
9
That means:
"apple" will be stored at index 2.
"banana" at index 9.






| Operation    | Average Time | Example                  |
| ------------ | ------------ | ------------------------ |
| Insert (set) | **O(1)**     | `ht.set("x", 100)`       |
| Lookup (get) | **O(1)**     | `ht.get("x")`            |
| Delete       | **O(1)**     | remove key quickly       |
| Space        | **O(n)**     | stores pairs efficiently |



*/
function hash(key,arrayLen){
    let total=0;
    for(let char of key){
        let value=char.charCodeAt(0);
        total=(total+value)%arrayLen;
    }
    return total;
}

/*
Drawbacks of our hash:
-Only hashes strings.
-Not constant time - linear in key length(the number of operations we do depends on the length of the string)
-Could be a little more random
*/



function hash(key,arrayLen){
    let total=0;
    let WEIRD_PRIME=31;
    /*
    Why we do Math.min? because if our character is "catafdjkdsafj....upto 2000 " wee
     will go to the each of the character in the key(word) which will take more time. So 
     stop it within 100 characters
    */
    for(let i=0;i<Math.min(key.length,100);i++){
        let char=key[i];
        let value=char.charCodeAt(0)-96;
        total=(total*WEIRD_PRIME + value)%arrayLen;
    }
    return total;
}
/*
Improvements made in the above code:


Improvement 1: Limit to 100 characters
for (let i = 0; i < Math.min(key.length, 100); i++) {

We only hash the first 100 characters.
If someone accidentally enters a long string (e.g. "Supercalifragilisticexpialidocious.....(10000 chars)"),
the hash function won’t take forever — it will stop after 100 chars.

🔹 Benefit: Faster hashing for long strings without much accuracy loss (since early chars already randomize enough).
🧩 Example:
hash("superlongstringof10000characters", 10);
✅ This will still work efficiently — it won’t freeze or be slow.


Improvement 2: char.charCodeAt(0) - 96
let value = char.charCodeAt(0) - 96;
This converts letters into a small range:
'a' → 1
'b' → 2
'z' → 26

Instead of using ASCII values like 97–122, we normalize it to smaller numbers, making our hash values more consistent and readable.
🧩 Example:
Before: 'a' (97), 'b' (98), 'z' (122)
Now: 'a' (1), 'b' (2), 'z' (26)




Improvement 3: Use a prime number multiplier (31)
total = (total * WEIRD_PRIME + value) % arrayLen;

This is the biggest improvement.
We don’t just add values — we combine them using multiplication with a prime number.

🔹 Why prime number?
Primes help distribute results more evenly across the array (less collision).

🧩 Example:
Let’s hash "abc" and "acb" with arrayLen = 10

Old version:
("a" + "b" + "c") = 97 + 98 + 99 = 294
294 % 10 = 4
("a" + "c" + "b") = 97 + 99 + 98 = 294
294 % 10 = 4
➡️ Both "abc" and "acb" → 4 (collision!)


New Version:
For "abc", arrayLen = 100
total = (0*31 + 1) % 100 = 1
total = (1*31 + 2) % 100 = 33
total = (33*31 + 3) % 100 = 1026 % 100 = 26
✅ Hash("abc") = 26

For "cab", arrayLen = 100
total = (0*31 + 3) % 100 = 3
total = (3*31 + 1) % 100 = 94
total = (94*31 + 2) % 100 = 2916 % 100 = 16
✅ Hash("cab") = 16

✅ Now they are different (26 vs 16) — no collision!

RULE:
Use prime numbers with the key calculation to avoid collision.
*/