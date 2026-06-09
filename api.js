async function fetchUsersAPI() {
    const response = await fetch('http://localhost:8000/users');
    return response.json();
}

async function createUserAPI(user) {
    const response = await fetch('http://localhost:8000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    });
    return response.json();
}

async function getUserAPI(id) {
    const response = await fetch(`http://localhost:8000/users/${id}`);
    return response.json();
}

async function updateUserAPI(id, user) {
    const response = await fetch(`http://localhost:8000/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    });
    return response.json();
}

async function deleteUserAPI(id) {
    const response = await fetch(`http://localhost:8000/users/${id}`, {
        method: 'DELETE'
    });
}