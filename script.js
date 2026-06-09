let globalUsers = [];
const userForm = document.getElementById('userForm');
const userList = document.getElementById('userList');

document.addEventListener('DOMContentLoaded', async () => {
    globalUsers = await fetchUsersAPI();
    updateUserList(globalUsers);
});

userForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(userForm);
    const user = {
        name: formData.get('name'),
        email: formData.get('email'),
        role: formData.get('role')
    };

    if (userForm.dataset.editId) {
        await updateUserAPI(userForm.dataset.editId, user);
        delete userForm.dataset.editId;
    } else {
        await createUserAPI(user);
    }

    window.location.reload();
});

function populateForm(user) {
    userForm.elements.name.value = user.name;
    userForm.elements.email.value = user.email;
    userForm.elements.role.value = user.role;
    userForm.dataset.editId = user.id;
}

function updateUserList(users) {
    userList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `${user.name} - ${user.email} - ${user.role}`;
        
        const editButton = document.createElement('button');
        editButton.className = 'edit';
        editButton.textContent = 'Edit';
        editButton.onclick = () => handleEdit(user.id);

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete';
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = async () => await handleDelete(user.id);

        li.appendChild(editButton);
        li.appendChild(deleteButton);
        userList.appendChild(li);
    });
}

async function handleDelete(id) {
    await deleteUserAPI(id);
    window.location.reload();
}

async function handleEdit(id) {
    const user = await getUserAPI(id);
    populateForm(user);
}