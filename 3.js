let n = Number(prompt("Enter N:"));
let k = Number(prompt("Enter K:"));

let ans = -1;

for (let x = 0; x <= 100000; x++) {

    let num = n + x;

    let s = num + "";
    let rev = s.split("").reverse().join("");

    if (s == rev && num % k == 0) {
        ans = x;
        break;
    }
}

alert(ans);