async function loadUsers() {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const users = await res.json();
        
        document.getElementById("emptyMsg").style.opacity = 0;
        document.getElementById("table-wrap").style.opacity = 1;
        const tbody = document.getElementById('usersTableBody');
        tbody.innerHTML = "";

        users.forEach(user => {
            tbody.innerHTML += `
                <tr id="user-${user.id}">
                    <td>${user.name}</td> 
                    <td>${user.phone}</td>
                    <td>${user.email}</td>
                    <td>${user.address.city}, ${user.address.street}</td>
                    <td>
                        <button class="btn danger" onclick="deleteUser(${user.id})">حذف</button>
                        <button class="btn danger" onclick="editUser(${user.id}, '${user.name}', '${user.email}')">ویرایش</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error('Error loading users:', error);
        alert("Error loading users: " + error.message);
    }
}

async function addUser() {
    try {
        const name = document.getElementById('nameInput').value.trim();
        const email = document.getElementById('emailInput').value.trim();

        if (!name || !email) {
            alert("Name and email cannot be empty.");
            return;
        }

        const res = await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            body: JSON.stringify({
                name: name,
                email: email
            }),
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            }
        });

        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const user = await res.json();

        const tbody = document.getElementById('usersTableBody');
        tbody.innerHTML += `
            <tr>
                <td>${name}</td> 
                <td>N/A</td>
                <td>${email}</td>
                <td>N/A</td>
                <td>
                    <button class="btn danger" onclick="deleteUser(${user.id})">حذف</button>
                    <button class="btn danger" onclick="editUser(${user.id}, '${user.name}', '${user.email}')">ویرایش</button>
                </td>
        </tr>
        `;
        
        alert(`User ${user.name} added successfully!`);
        
        // Clear input fields
        document.getElementById('nameInput').value = '';
        document.getElementById('emailInput').value = '';
    } catch (error) {
        console.error('Error adding user:', error);
        alert("Error adding user: " + error.message);
    }
}

const form = document.getElementById("signupForm");

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    await addUser();
});

async function deleteUser(id) {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            method: 'DELETE'
        });

        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        alert(`User with ID ${id} deleted successfully!`);
        await loadUsers(); // Refresh the user list after deletion
    } catch (error) {
        console.error('Error deleting user:', error);
        alert("Error deleting user: " + error.message);
    }
}

async function editUser(id, oldName, oldEmail) {
    try {
        const newName = prompt("Enter new name:", oldName);
        const newEmail = prompt("Enter new email:", oldEmail);

        if (!newName || !newEmail) {
            alert("Name and email cannot be empty.");
            return;
        }

        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({
                name: newName,
                email: newEmail
            }),
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            }
        });

        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const user = await res.json();

        alert(`User ${user.name} updated successfully!`);
        await loadUsers();

        const row = document.getElementById(`user-${id}`);
        if (row) {
            row.children[0].textContent = user.name;
            row.children[2].textContent = user.email;
        }
    } catch (error) {
        console.error('Error updating user:', error);
        alert("Error updating user: " + error.message);
    }
}