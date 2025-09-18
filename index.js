// This is the Fizz-Buzz game.
// It will go up to the number you enter.

// View the results in console log

// This line asks for your number and saves it.
let answer = parseInt(prompt("Please enter the number you would like to Fizz-Buzz up to: "))

// This loop counts from 1 to your number.
for (let i = 1; i <= answer; i++) {

    // This checks if the number can be divided by both 3 and 5.
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i, "Fizz-Buzz!");

    // This checks if the number can be divided by 3.
    } else if (i % 3 === 0) {
        console.log(i, "Fizz");

    // This checks if the number can be divided by 5.
    } else if (i % 5 === 0) {
        console.log(i, "Buzz");

    // If none of the above are true, it just prints the number.
    } else {
        console.log(i);
    }
}