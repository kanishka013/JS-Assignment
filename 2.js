let n = Number(prompt("Enter N:"));
let s = Number(prompt("Enter seed:"));

let x = n;

for (let i = 1; i <= 3; i++) {

    if (x % 2 == 0) {
        x = x / 2 + s;
    } else {
        x = x * 3 - s;
    }
}

let mid = Math.floor(x / 10) % 10;

if (x >= 100 && x <= 999 && mid == s) {
    alert("YES " + x);
} else {
    alert("NO " + x);
}