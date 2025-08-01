# Number Guessing Game

A simple command-line number guessing game built with Node.js. The game generates a random number between 1 and 100, and the player has to guess it within a limited number of attempts based on the selected difficulty level.

> **Challenge Source:** This project is based on the [Number Guessing Game challenge](https://roadmap.sh/projects/number-guessing-game) from [roadmap.sh](https://roadmap.sh).

## Features

- **Multiple Difficulty Levels:**
  - Easy: 10 attempts
  - Medium: 5 attempts  
  - Hard: 3 attempts

- **Interactive Gameplay:**
  - Real-time feedback (higher/lower hints)
  - Input validation
  - Time tracking
  - Personal best record tracking

- **Play Again Option:** Continue playing multiple rounds without restarting the application

## How to Play

1. **Select Difficulty:** Choose between Easy (10 chances), Medium (5 chances), or Hard (3 chances)
2. **Make Your Guess:** Enter a number between 1 and 100
3. **Get Feedback:** The game will tell you if your guess is too high or too low
4. **Win or Lose:** Guess the correct number within the allowed attempts to win
5. **Track Your Progress:** See your completion time and best record

## Installation & Setup

### Prerequisites
- Node.js installed on your system

### Running the Game

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jmlc643/number-guessing-game.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd number-guessing-game
   ```

3. **Run the game using one of these methods:**

   **Method 1: Using npm script**
   ```bash
   npm run start
   ```

   **Method 2: Direct Node.js execution**
   ```bash
   node index.js
   ```

## Game Rules

- You must guess a number between 1 and 100
- The number of attempts depends on your chosen difficulty level
- Invalid inputs (numbers outside 1-100 range) don't count as attempts
- The game tracks your completion time
- Your best record (fewest attempts) is saved during the session

## Example Gameplay

```
Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.
You have 5 chances to guess the correct number.

Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)

Enter your choice (1-3): 2

Great! you have chosen Medium difficulty level.
Let's start the game!

Enter you guess: 50
Incorrect! the number is greater than 50.

Enter you guess: 75
Incorrect! the number is less than 75.

Enter you guess: 63
Congratulations! You guessed the correct number in 3 attempts.

Time taken: 15.4 seconds

Do you want to play again? (yes/no): no

Your best record is 3 attempts.
Thank you for playing the Number Guessing Game!
```

## Project Structure

```
number-guessing-game/
├── index.js          # Main game logic
├── package.json      # Project configuration and scripts
└── README.md         # Project documentation
```

## Technologies Used

- **Node.js** - Runtime environment
- **Readline** - Built-in Node.js module for handling user input

## Contributing

Feel free to fork this project and submit pull requests for any improvements or bug fixes.

## License

This project is licensed under the ISC License.