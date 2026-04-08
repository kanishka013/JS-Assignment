let L = Number(prompt("Enter L:"));
let R = Number(prompt("Enter R:"));
let K = Number(prompt("Enter K:"));
let count = 0;

for (let i = L; i <= R; i++) {

    if (i % K == 0) {

        let str = i + "";

        if (str.includes("0") == false) {

            let sum = 0;
	    let num = i;

            while (num > 0) {
                sum = sum + (num % 10);
                num = Math.floor(num / 10);
            }

            let prime = true;

            if (sum < 2) prime = false;

            for (let j = 2; j < sum; j++) {
                if (sum % j == 0) {
                    prime = false;
                }
            }

            if (prime == true) {
                count = count + 1;
            }
        }
    }
}

alert(count);

