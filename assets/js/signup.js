// ===== SIGN UP FORM HANDLER =====

// Get the form element
const signupForm = document.getElementById('signupForm');

// Listen for form submission
signupForm.addEventListener('submit', function(event) {
    // Stop the form from reloading the page
    event.preventDefault();

    // Get the input values from the form
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const password = document.getElementById('passwordInput').value.trim();

    // Basic validation - check if all fields have values
    if (!name || !email || !password) {
        alert('Please fill in all fields!');
        return;
    }

    // Check if password is at least 6 characters
    if (password.length < 6) {
        alert('Password must be at least 6 characters long!');
        return;
    }

    // Get all saved users from localStorage (or empty array if none exist)
    const savedUsers = localStorage.getItem('allUsers');
    const usersList = savedUsers ? JSON.parse(savedUsers) : [];

    // Check if email already exists (prevent duplicates)
    const emailExists = usersList.some(function(user) {
        return user.email === email;
    });

    if (emailExists) {
        alert('This email is already registered! Please use a different email.');
        return;
    }

    // Create a new user object
    const newUser = {
        name: name,
        email: email,
        password: password
    };

    // Add the new user to the list
    usersList.push(newUser);

    // Save all users to localStorage
    localStorage.setItem('allUsers', JSON.stringify(usersList));

    // Show success message
    alert('Sign up successful! You can now log in.');

    // Clear the form
    signupForm.reset();

    // Redirect to login page
    window.location.href = '/login.html';
});
