// This function runs when the "Calculate Age" button is clicked.
function calculateAge() {
    // --- Input ---
    // Get the value from the input field using its ID.
    const birthYearValue = document.getElementById('birthYearInput').value;
    const resultElement = document.getElementById('result');

    // --- Validation ---
    // Check if the input is empty or not a valid number.
    // isNaN() checks if a value is "Not-a-Number".
    if (birthYearValue === "" || isNaN(birthYearValue)) {
        resultElement.textContent = "Please enter a valid year.";
        resultElement.classList.add('text-red-500'); // Add error color
        return; // Stop the function if the input is invalid
    }

    // Convert the input value (which is a string) to a number.
    const birthYear = parseInt(birthYearValue);

    // Get the current year from the Date object.
    const currentYear = new Date().getFullYear();

    // Additional check for future years or very old years.
    if (birthYear > currentYear || birthYear < 1900) {
         resultElement.textContent = "Please enter a year between 1900 and the current year.";
         resultElement.classList.add('text-red-500');
         return;
    }

    // Calculate the age using the subtraction operator.
    let age = currentYear - birthYear;

    // --- Output ---
    // Display the calculated age in the result element.
    resultElement.classList.remove('text-red-500'); // Remove error color if it was there
    resultElement.textContent = `You are ${age} years old.`;
}
