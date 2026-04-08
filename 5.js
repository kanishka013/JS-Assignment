let n = Number(prompt("Enter N:"));
let s = Number(prompt("Enter seed:"));

let m = 0;
let sum = 0;

let skip = s + 2;

while (sum < n) {

    m = m + 1;

    if (m % skip != 0) {
        sum = sum + m;
    }
}

alert(m + " " + sum);