const baseUrl = 'http://localhost:3000';

document.addEventListener("DOMContentLoaded", function () {
    const addUserBtn = document.getElementById("add");
    fetchUsersAndRender();
    addUserBtn.addEventListener("click", addUser);
});

function fetchUsersAndRender() {
    fetch(`${baseUrl}/users`)
        .then(response => response.json())
        .then(data => {
            renderUsers(data);
        })
        .catch(error => {
            console.error("Error al obtener los usuarios:", error);
        });
}

function renderUsers(users) {
    const list = document.getElementById("users");
    list.innerHTML = "";
    users.forEach(user => {
        const listItem = document.createElement("li");
        listItem.textContent = `${user.name} / ${user.role} / ${user.email} `;

        const promoteBtn = document.createElement("button");
        promoteBtn.textContent = "Promote";
        promoteBtn.onclick = function() {
            let newRole = getNewRoleByPromotion(user.role);
            updateRoleUser(user.id, newRole);
        };
        listItem.appendChild(promoteBtn);

        const demoteBtn = document.createElement("button");
        demoteBtn.textContent = "Demote";
        demoteBtn.onclick = function() {
            let newRole = getNewRoleByDemotion(user.role);
            updateRoleUser(user.id, newRole);
        };
        listItem.appendChild(demoteBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function() {
            if (confirm(`¿Está seguro de que desea eliminar a ${user.name}?`)) {
                deleteUser(user.id);
            }
        };
        listItem.appendChild(deleteBtn);

        list.appendChild(listItem);
    });
}

function addUser() {
    const nameInput = document.querySelector('input[name="name"]');
    const emailInput = document.querySelector('input[name="email"]');
    const roleSelect = document.querySelector('select[name="role"]');
    const name = nameInput.value;
    const email = emailInput.value;
    const role = roleSelect.value;

    if (!name || !role || !email) {
        alert("Por favor, complete todos los campos.");
        return;
    }

    fetch(`${baseUrl}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, role, email })
    })
    .then(response => response.json())
    .then(() => {
        fetchUsersAndRender();
        clearForm();
    })
    .catch(error => {
        console.error("Error al agregar el usuario:", error);
    });
}

function updateRoleUser(id, newRole) {
    fetch(`${baseUrl}/users/${id}`)
        .then(response => {
            if (!response.ok) throw new Error('No se pudo obtener el usuario');
            return response.json();
        })
        .then(user => {
            const updatedUser = { ...user, role: newRole };
            return fetch(`${baseUrl}/users/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedUser)
            });
        })
        .then(response => {
            if (!response.ok) throw new Error('No se pudo actualizar el usuario');
            return response.json();
        })
        .then(() => {
            fetchUsersAndRender();
        })
        .catch(error => {
            console.error("Error al actualizar el rol del usuario:", error);
        });
}

function deleteUser(id) {
    fetch(`${baseUrl}/users/${id}`, {
        method: 'DELETE'
    })
    .then(response => {
        if (!response.ok) throw new Error('No se pudo eliminar el usuario');
        return response.json();
    })
    .then(() => {
        fetchUsersAndRender();
    })
    .catch(error => {
        console.error("Error al eliminar el usuario:", error);
    });
}

function getNewRoleByPromotion(currentRole) {
    if (currentRole === "Viewer") return "Editor";
    if (currentRole === "Editor") return "Admin";
    return "Admin";
}

function getNewRoleByDemotion(currentRole) {
    if (currentRole === "Admin") return "Editor";
    if (currentRole === "Editor") return "Viewer";
    return "Viewer";
}

function clearForm() {
    document.querySelector('input[name="name"]').value = "";
    document.querySelector('input[name="email"]').value = "";
    document.querySelector('select[name="role"]').value = "Admin";
}