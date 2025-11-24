function numberCompare(num1,num2){
    return num1-num2;
    //to get in descending order just return num2-num1 
}


//generally sort() converts elements to strings and sorts in lexicographical(order in dictionary) order. for eg:[6,4,15,10] will be sorted as [10,15,4,6] as '1' comes before '4' and '6' in dictionary order.
//to sort in numerical order we need to provide a compare function as shown above.
console.log([6,4,15,10].sort(numberCompare)); // [4,6,10,15]


function compareByLen(str1,str2){
    return str1.length-str2.length;
}
console.log(["Steele","Colt","Data Structures","Algorithms"].sort(compareByLen)); //["Colt", "Steele", "Algorithms", "Data Structures"]


/*
Explanation for number compare
Start

Initial array: [10, -2, 8, 4, 3]
We build the sorted array one element at a time.

1) Start with first element

Sorted prefix: [10]

2) Insert -2

Compare -2 with 10:

-2 - 10 = -12 → negative, so -2 comes before 10.

Sorted prefix becomes: [-2, 10]

3) Insert 8

Compare 8 with 10:

8 - 10 = -2 → negative, so move before 10.

Now compare 8 with -2:

8 - (-2) = 10 → positive, so 8 stays after -2.

Sorted prefix becomes: [-2, 8, 10]

4) Insert 4

Compare 4 with 10:

4 - 10 = -6 → negative → move left.

Compare 4 with 8:

4 - 8 = -4 → negative → move left.

Compare 4 with -2:

4 - (-2) = 6 → positive → stop; place 4 after -2.

Sorted prefix becomes: [-2, 4, 8, 10]

5) Insert 3

Compare 3 with 10:

3 - 10 = -7 → negative → move left.

Compare 3 with 8:

3 - 8 = -5 → negative → move left.

Compare 3 with 4:

3 - 4 = -1 → negative → move left.

Compare 3 with -2:

3 - (-2) = 5 → positive → stop; place 3 after -2.

Sorted prefix becomes: [-2, 3, 4, 8, 10]

Final result

[-2, 3, 4, 8, 10]

Quick recap

The compare function returns a - b.

If negative → a should come before b.

If positive → a should come after b.

.sort(numberCompare) uses many such comparisons internally (order of comparisons depends on engine), but the final outcome (ascending numeric order) is the same: [-2, 3, 4, 8, 10].

Would you like the same walkthrough but showing a different internal algorithm (e.g., pairwise comparisons like bubble sort or a quicksort-style partition) so you can compare styles?
*/