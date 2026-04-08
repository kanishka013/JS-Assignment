let base = Number(prompt("Enter base:"));
let d = Number(prompt("Enter distance:"));
let late = Number(prompt("Enter late:"));
let s = Number(prompt("Enter seed:"));

let fare = base + 7 * d;

if (late > 15) {
    fare = fare + 20;
}

if (d > 10) {
    fare = fare + Math.floor(fare * 0.1);
}

if (s % 2 == 1) {
    fare = fare - s;
} else {
    fare = fare + s;
}

fare = Math.ceil(fare / 5) * 5;

alert(fare);