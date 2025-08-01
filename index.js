const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function menu() {
    console.log("Welcome to the Number Guessing Game!");
    console.log("I'm thinking of a number between 1 and 100.");
    console.log("You have 5 chances to guess the correct number.");
    console.log("\nPlease select the difficulty level:");
    console.log("1. Easy (10 chances)");
    console.log("2. Medium (5 chances)");
    console.log("3. Hard (3 chances)");
    const answer = await askQuestion("\nEnter your choice (1-3): ");
    const opt = parseInt(answer);
    if (opt <= 0 || opt > 3) {
        console.log("Invalid option. Please try again.");
        return await menu();
    }
    return opt;
}

function game(opt) {
    let difficulty, chances;
    switch (opt) {
        case 1:
            difficulty = 'Easy'
            chances = 10
            break;
        case 2:
            difficulty = 'Medium'
            chances = 5
            break;
        case 3:
            difficulty = 'Hard'
            chances = 3
            break;
        default:
            console.log("Invalid option. Please try again.");
            return game(menu());
    }

    console.log(`\nGreat! you have chosen ${difficulty} difficulty level.`)
    console.log('Let\'s start the game!\n');
    return chances
}

async function tryGuess(chances) {
    const numberToGuess = Math.floor(Math.random() * 100) + 1
    let attempts = 0
    let hasWon = false;
    const startTime = Date.now()
    while (attempts !== chances) {
        const answer = await askQuestion(`Enter you guess: `);
        const guess = parseInt(answer);
        if (guess < 1 || guess > 100) {
            console.log("Invalid guess. Please enter a number between 1 and 100.\n");
            continue;
        }
        attempts++;
        if (guess === numberToGuess) {
            hasWon = true;
            console.log(`Congratulations! You guessed the correct number in ${attempts} attempts.`);
            break;
        } else if (guess < numberToGuess) {
            console.log(`Incorrect! the number is greater than ${guess}.\n`);
        } else if (guess > numberToGuess) {
            console.log(`Incorrect! the number is less than ${guess}.\n`);
        }
    }
    if (!hasWon) console.log(`The correct number was ${numberToGuess}.`)
    const endTime = Date.now();
    const timeTaken = (endTime - startTime) / 1000;
    console.log(`\nTime taken: ${timeTaken} seconds`);
    return {attempts, hasWon};
}

async function main() {
    let stillPlaying = true;
    let maxRecord = 0;
    while (stillPlaying) {
        const opt = await menu();
        const chances = game(opt);
        const {attempts, hasWon} = await tryGuess(chances);
        const playAgain = await askQuestion("Do you want to play again? (yes/no): ");
        stillPlaying = playAgain.toLowerCase() === 'yes';
        if (maxRecord === 0 && hasWon) {
            maxRecord = attempts;
        } else if (attempts < maxRecord && hasWon) {
            maxRecord = attempts;
        }
    }
    console.log(`\nYour best record is ${maxRecord} attempts.`);
    console.log("Thank you for playing the Number Guessing Game!");
    rl.close();
}

main();