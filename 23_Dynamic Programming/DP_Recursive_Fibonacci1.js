function fib(n){
    if(n<=2) return 1;
    return fib(n-1)+fib(n-2);
}


/*
| Step | Function | What happens                         | Result      |
| ---- | -------- | ------------------------------------ | ----------- |
| 1    | `fib(5)` | not ≤2 → calls `fib(4)` and `fib(3)` | waits       |
| 2    | `fib(4)` | not ≤2 → calls `fib(3)` and `fib(2)` | waits       |
| 3    | `fib(3)` | not ≤2 → calls `fib(2)` and `fib(1)` | waits       |
| 4    | `fib(2)` | ≤2 → returns **1**                   | 1           |
| 5    | `fib(1)` | ≤2 → returns **1**                   | 1           |
| 6    | `fib(3)` | adds 1+1 = **2**                     | returns 2   |
| 7    | `fib(2)` | ≤2 → returns **1**                   | 1           |
| 8    | `fib(4)` | adds 2+1 = **3**                     | returns 3   |
| 9    | `fib(3)` | calls again (new one) → returns 2    | 2           |
| 10   | `fib(5)` | adds 3+2 = **5**                     | returns 5 ✅ |

*/


/*
Time Complexity: O(2^n) Exponential Time

O(2^n) is very bad/worse even compared to O(n^2)

🧩 Step 1: See how the recursion tree grows
Let’s write the call tree for a few values:

For fib(5):
fib(5)
├── fib(4)
│   ├── fib(3)
│   │   ├── fib(2)
│   │   └── fib(1)
│   └── fib(2)
└── fib(3)
    ├── fib(2)
    └── fib(1)


Now count how many total calls are there:
Node	Count
fib(5)	1
fib(4)	1
fib(3)	2
fib(2)	3
fib(1)	2
Total calls	9

So for n = 5, we have 9 calls.

Let’s check for smaller ones:
n	# of calls
1	1
2	1
3	3
4	5
5	9
6	15
7	25
You can see the number of calls grows almost doubling each time 🔥.

🧠 Step 2: Why does it double?
Because every time you call fib(n), it spawns two more calls:
fib(n)
 ↙     ↘
fib(n-1)  fib(n-2)


Each of those calls again creates two more:
fib(n-1)  → fib(n-2), fib(n-3)
fib(n-2)  → fib(n-3), fib(n-4)
…and so on.

So roughly, at each level, the number of calls almost doubles compared to the previous level.
That’s why the total number of nodes in the recursion tree grows exponentially — like 2ⁿ.

*/