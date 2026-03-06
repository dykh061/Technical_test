async function fetchUserData() {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const users = await response.json();
  
      const result = users.map((user) => {
        return {
          name: user.name,
          email: user.email,
          companyName: user.company.name
        };
      });
  
      return result;
  
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }
  
  async function loadUsers() {
  
    const data = await fetchUserData();
  
    const list = document.getElementById("result");
  
    list.innerHTML = "";
  
    data.forEach(user => {
      const li = document.createElement("li");
  
      li.innerHTML =
        `<b>${user.name}</b> - ${user.email} - ${user.companyName}`;
  
      list.appendChild(li);
    });
  
  }