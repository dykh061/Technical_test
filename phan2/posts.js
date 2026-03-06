let posts = [];
let currentIndex = 0;
const limit = 10;

async function fetchPosts(){

    try{

        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        posts = await response.json();

        renderPosts();

    }catch(error){

        document.getElementById("postContainer").innerHTML =
        "<p class='text-danger'>Error loading posts</p>";

    }

}

function renderPosts(){

    const container = document.getElementById("postContainer");

    const nextPosts = posts.slice(currentIndex, currentIndex + limit);

    nextPosts.forEach(post => {

        const div = document.createElement("div");

        div.className = "card mb-3 shadow-sm";

        div.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">Post ${post.id}</h5>
                <h6 class="text-primary">${post.title}</h6>
                <p class="card-text">${post.body}</p>
            </div>
        `;

        container.appendChild(div);

    });

    currentIndex += limit;

}

document.getElementById("loadMoreBtn").addEventListener("click", renderPosts);

fetchPosts();