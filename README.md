
                                   JS-ASSIGNMENT


This repository contains solutions for Assignment 4 of Fundamentals of Web Design.

Each question is solved in a separate JavaScript file and linked with a simple HTML file.

Files

Q1.html → 1.js
Q2.html → 2.js
Q3.html → 3.js
Q4.html → 4.js
Q5.html → 5.js
Q6.html → 6.js

Each program takes input using prompt() and shows output using alert() as required.

Approach

I) Question 1

Loop from L to R.
Check divisibility by K.
Skip numbers containing 0.
Find sum of digits and check if it is prime.
Count valid numbers.

II) Question 2

Start with N.
Repeat 3 times:

if even, divide by 2 and add seed
if odd, multiply by 3 and subtract seed
  Check if final number is 3 digit and middle digit equals seed.

III) Question 3

Try values of X from 0 to 100000.
Check if N + X is palindrome.
Also check if divisible by K.
Return first valid X.

IV) Question 4

Start with base + 7 * distance.
Add 20 if late.
Add 10 percent if distance > 10.
Adjust using seed.
Round to nearest multiple of 5.

V) Question 5

Keep adding numbers from 1 onwards.
Skip numbers divisible by seed + 2.
Stop when sum becomes at least N.
Print m and sum.

VI) Question 6

Compute score using formula.
If negative make it 0.
If total submissions > 50 subtract 10.
Check pass or fail.

VII) Complexity

Q1: O(R)
Q2: O(1)
Q3: O(100000)
Q4: O(1)
Q5: O(m)
Q6: O(1)
