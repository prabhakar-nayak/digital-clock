// Function to update date and time on the screen
function updateClock() {
  const now = new Date(); // Function to update date and time on the screen
  const date = now.toDateString(); // Convert date into readable format (example: Mon Feb 05 2026)
  document.getElementById("date").innerText = date; // Show the date inside the element with id "date"

  // Get hours, minutes, and seconds
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Decide whether it's AM or PM
  let ampm = hours >= 12 ? "PM" : "AM";

  // Convert 24-hour time to 12-hour format
  hours = hours % 12;

  // If hour becomes 0, set it to 12
  hours = hours ? hours : 12;

  // Add zero in front if numbers are less than 10
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Display the final time in HH:MM:SS AM/PM format
  document.getElementById("clock").innerText =
    `${hours}:${minutes}:${seconds} ${ampm}`;
}

// Call updateClock() every 1 second
setInterval(updateClock, 1000);

// Call once immediately so time shows without delay
updateClock();
