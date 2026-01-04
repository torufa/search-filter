const users = [
    {
        name: "Jonas Jaeken",
        pic: "https://images.unsplash.com/photo-1602233158242-3ba0ac4d2167?q=80&w=736&auto=format&fit=crop",
        bio: "A professional software developer, lives in Morocco",
        status: "Active"
    },
    {
        name: "Aisha Rahman",
        pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=687&auto=format&fit=crop",
        bio: "UX designer who loves minimal design and coffee",
        status: "Inactive"
    },
    {
        name: "Daniel Cooper",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop",
        bio: "Frontend engineer passionate about animations",
        status: "Active"
    },
    {
        name: "Lina Morales",
        pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=687&auto=format&fit=crop",
        bio: "Digital artist and illustrator from Spain",
        status: "Inactive"
    },
    {
        name: "Ahmed Hassan",
        pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=687&auto=format&fit=crop",
        bio: "Cyber security analyst and tech blogger",
        status: "Active"
    },
    {
        name: "Sophia Lee",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=687&auto=format&fit=crop",
        bio: "Creative content creator and lifestyle vlogger",
        status: "Inactive"
    },
    {
        name: "Michael Brown",
        pic: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=687&auto=format&fit=crop",
        bio: "Backend developer who enjoys solving complex problems",
        status: "Active"
    },
    {
        name: "Noura Al-Fayed",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop",
        bio: "Product manager with a passion for innovation",
        status: "Inactive"
    },
    {
        name: "Ethan Walker",
        pic: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=687&auto=format&fit=crop",
        bio: "Mobile app developer and startup enthusiast",
        status: "Active"
    },
    {
        name: "Zara Khan",
        pic: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=687&auto=format&fit=crop",
        bio: "Self-taught programmer and tech community mentor",
        status: "Inactive"
    },
    {
        name: "Ahmed Hassan",
        pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=687&auto=format&fit=crop",
        bio: "Cyber security analyst and tech blogger",
        status: "Inactive"
    },
    {
        name: "Sophia Lee",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=687&auto=format&fit=crop",
        bio: "Creative content creator and lifestyle vlogger",
        status: "Active"
    },
    {
        name: "Michael Brown",
        pic: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=687&auto=format&fit=crop",
        bio: "Backend developer who enjoys solving complex problems",
        status: "Inactive"
    },
    {
        name: "Ahmed Hassan",
        pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=687&auto=format&fit=crop",
        bio: "Cyber security analyst and tech blogger",
        status: "Active"
    },
    {
        name: "Sophia Lee",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=687&auto=format&fit=crop",
        bio: "Creative content creator and lifestyle vlogger",
        status: "Inactive"
    },
    {
        name: "Michael Brown",
        pic: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=687&auto=format&fit=crop",
        bio: "Backend developer who enjoys solving complex problems",
        status: "Active"
    },
    {
        name: "Noura Al-Fayed",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop",
        bio: "Product manager with a passion for innovation",
        status: "Inactive"
    },
    {
        name: "Ethan Walker",
        pic: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=687&auto=format&fit=crop",
        bio: "Mobile app developer and startup enthusiast",
        status: "Active"
    },
    {
        name: "Zara Khan",
        pic: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=687&auto=format&fit=crop",
        bio: "Self-taught programmer and tech community mentor",
        status: "Inactive"
    },
    {
        name: "Ahmed Hassan",
        pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=687&auto=format&fit=crop",
        bio: "Cyber security analyst and tech blogger",
        status: "Inactive"
    },
    {
        name: "Sophia Lee",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=687&auto=format&fit=crop",
        bio: "Creative content creator and lifestyle vlogger",
        status: "Active"
    },
    {
        name: "Michael Brown",
        pic: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=687&auto=format&fit=crop",
        bio: "Backend developer who enjoys solving complex problems",
        status: "Inactive"
    },
    {
        name: "Noura Al-Fayed",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop",
        bio: "Product manager with a passion for innovation",
        status: "Active"
    },
    {
        name: "Ethan Walker",
        pic: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=687&auto=format&fit=crop",
        bio: "Mobile app developer and startup enthusiast",
        status: "Inactive"
    },
    {
        name: "Zara Khan",
        pic: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=687&auto=format&fit=crop",
        bio: "Self-taught programmer and tech community mentor",
        status: "Active"
    }
];

function showUsers(arr) {
    arr.forEach(function(user){
       let cardWrapper = document.querySelector(".cardWrapper");

       let card = document.createElement("div");
       card.classList.add("card");

       let img = document.createElement("img");
       img.src = user.pic;

       let blur = document.createElement("div");
       blur.classList.add("blur");
       blur.style.backgroundImage = `url(${user.pic})`;

       let content = document.createElement("div");
       content.classList.add("content");

       let h2 = document.createElement("h2");
       h2.innerText = user.name;

       let p = document.createElement("p");
       p.innerText = user.bio;

       let span = document.createElement("span");
       span.innerText = user.status;

       if(user.status === "Active"){
        span.classList.add("active");
       }else{
        span.classList.add("inactive");
       }

       content.appendChild(h2);
       content.appendChild(p);
       content.appendChild(span);

       card.appendChild(img);
       card.appendChild(blur);
       card.appendChild(content);

       cardWrapper.appendChild(card);
    });
}

let currentStatus = "All";

function filterAndShow() {
    let cardWrapper = document.querySelector(".cardWrapper");
    cardWrapper.innerHTML = "";

    let searchValue = document.querySelector("input").value.toLowerCase();

    let filteredUsers = users.filter(user => {
        let statusMatch = (currentStatus === "All") || (user.status === currentStatus);
        let nameMatch = user.name.toLowerCase().startsWith(searchValue);
        return statusMatch && nameMatch;
    });

    if(filteredUsers.length === 0) {
        cardWrapper.innerHTML = "<h1>⚠️ No Result Found ⚠️</h1>";
        return;
    }

    showUsers(filteredUsers);
}
filterAndShow();


let inp = document.querySelector("input");
inp.addEventListener("input", filterAndShow);

document.querySelector(".all").addEventListener("click", () => {
    currentStatus = "All";
    filterAndShow();
});

document.querySelector(".active").addEventListener("click", () => {
    currentStatus = "Active";
    filterAndShow();
});

document.querySelector(".inactive").addEventListener("click", () => {
    currentStatus = "Inactive";
    filterAndShow();
});