  // ===== LOGIN FORM HANDLER =====

// Get the form element
const loginForm = document.getElementById('loginForm');

// Listen for form submission
loginForm.addEventListener('submit', function(event) {
    // Stop the form from reloading the page
    event.preventDefault();

    // Get the input values from the form
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // Basic validation - check if all fields have values
    if (!email || !password) {
        alert('Please fill in all fields!');
        return;
    }

    // Get all saved users from localStorage
    const savedUsers = localStorage.getItem('allUsers');
    
    // If no users exist, show error
    if (!savedUsers) {
        alert('No users found. Please sign up first!');
        return;
    }

    // Convert the saved users string into a JavaScript array
    const usersList = JSON.parse(savedUsers);

    // Find the user with matching email and password
    const user = usersList.find(function(u) {
        return u.email === email && u.password === password;
    });

    // If user not found, show error
    if (!user) {
        alert('Invalid email or password! Please try again.');
        return;
    }

    // User found! Save their info to show they are logged in
    localStorage.setItem('currentUser', JSON.stringify(user));

    // Show success message
    alert('Login successful! Welcome ' + user.name + '!');

    // Clear the form
    loginForm.reset();

    // Redirect to a dashboard or home page
    // For now, show an alert. You can change this to window.location.href = '/dashboard.html';
    console.log('User logged in:', user);
});


// ===== LOGOUT FUNCTION =====

function logout() {
    // Remove the current user from localStorage
    localStorage.removeItem('currentUser');
    
    // Show message
    alert('You have been logged out!');
    
    // Redirect to login page
    window.location.href = '/login.html';
}


// ===== CHECK IF USER IS LOGGED IN (on page load) =====

// This runs when the page first loads
window.addEventListener('DOMContentLoaded', function() {
    const currentUser = localStorage.getItem('currentUser');
    
    if (currentUser) {
        const user = JSON.parse(currentUser);
        console.log('Welcome back, ' + user.name + '!');
    }
});
