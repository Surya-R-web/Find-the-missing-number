// Declare variables for the sequence and the missing number
let sequence = [];
let missingNumber = 0;

// Function to create the sequence
function generateSequence() {
  sequence = [];
  
  // Start from a small number (1 to 10)
  let start = Math.floor(Math.random() * 10) + 1;
  
  // Fixed step (example: +2)
  let step = 2;

  // Create 5 numbers in sequence
  for (let i = 0; i < 5; i++) {
    sequence.push(start + i * step);
  }

  // Pick a random index to hide
  let missingIndex = Math.floor(Math.random() * 5);
  missingNumber = sequence[missingIndex];

  // Replace that number with '?'
  sequence[missingIndex] = '?';

  // Show the sequence on the page
  document.getElementById("sequence").textContent = "Sequence: " + sequence.join(", ");
  
  // Clear previous guess and feedback
  document.getElementById("userGuess").value = "";
  document.getElementById("feedback").textContent = "";
}

// Function to check the user’s guess
function checkGuess() {
  let guess = parseInt(document.getElementById("userGuess").value);

  if (guess === missingNumber) {
    document.getElementById("feedback").textContent = "✅ Correct!";
    document.getElementById("feedback").style.color = "green";
  } else {
    document.getElementById("feedback").textContent = "❌ Try Again!";
    document.getElementById("feedback").style.color = "red";
  }
}

// Add event listeners to buttons
document.getElementById("checkBtn").addEventListener("click", checkGuess);
document.getElementById("newGameBtn").addEventListener("click", generateSequence);

// Start the game when page loads
window.onload = generateSequence;