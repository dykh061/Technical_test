let users = [];

async function fetchUsers(){

    try{

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        users = await response.json();

        renderUsers(users);

        loadCompanies();

    }catch(error){

        console.log("Error:", error);

    }

}

function renderUsers(data){

    const table = document.getElementById("userTable");

    table.innerHTML = "";

    data.forEach(user => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.company.name}</td>
        `;

        table.appendChild(row);

    });

}

function loadCompanies(){

    const filter = document.getElementById("companyFilter");

    const companies = [...new Set(users.map(user => user.company.name))];

    companies.forEach(company => {

        const option = document.createElement("option");

        option.value = company;

        option.textContent = company;

        filter.appendChild(option);

    });

}

function searchUsers(){

    const keyword = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered = users.filter(user =>
        user.name.toLowerCase().includes(keyword)
    );

    renderUsers(filtered);

}

function filterUsers(){

    const company = document.getElementById("companyFilter").value;

    const filtered = company
        ? users.filter(user => user.company.name === company)
        : users;

    renderUsers(filtered);

}

document
.getElementById("searchInput")
.addEventListener("input", searchUsers);

document
.getElementById("companyFilter")
.addEventListener("change", filterUsers);

fetchUsers();