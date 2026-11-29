const form = document.getElementById("help-form");
const emailInput = document.getElementById("email");
const issueInput = document.getElementById("issue");
const message = document.getElementById("message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page
  event.preventDefault();

  const email = emailInput.value.trim();
  const issue = issueInput.value.trim();

  if (email === "" || !emailInput.checkValidity()) {
    showMessage("Please enter a valid email address.", "error");
    emailInput.focus();
    return;
  }

  if (issue.length === 0) {
    showMessage("The issue is missing. Please describe it using at least 10 characters.", "error");
    issueInput.focus();
    return;
  }

  if (issue.length < 10) {
    const missing = 10 - issue.length;
    showMessage(
      "Your issue is too short. Add at least " + missing + " more character(s) to explain the problem.",
      "error"
    );
    issueInput.focus();
    return;
  }

  showMessage("Your issue passed the check. (Demo only: nothing has been sent or saved.)", "success");
});
