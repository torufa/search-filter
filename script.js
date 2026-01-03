const users = [
  {
    name: "Leira Cavia",
    pic: "https://rebeccalordart.com/wp-content/uploads/2023/12/vr6-6-796x1024.jpg",
    bio: "Creative fashion photographer"
  },
  {
    name: "Masuma Rahman",
    pic: "https://images.unsplash.com/photo-1585728748176-455ac5eed962?w=500&auto=format&fit=crop&q=60",
    bio: "Professional female model and influencer"
  },
  {
    name: "Jonas Jaeken",
    pic: "https://images.unsplash.com/photo-1620381537141-a7fcc5fc44dd?w=500&auto=format&fit=crop&q=60",
    bio: "Tech entrepreneur and software developer"
  },
  {
    name: "Lucrezia Curnaldos",
    pic: "https://images.unsplash.com/photo-1534612368275-e4cfd0f21b2d?w=500&auto=format&fit=crop&q=60",
    bio: "Smart business consultant"
  },
  {
    name: "Guenifi Ouassim",
    pic: "https://images.unsplash.com/photo-1720463671506-7da8ab4a7040?w=500&auto=format&fit=crop&q=60",
    bio: "Fitness coach and personal trainer"
  },
  {
    name: "Viktor Forgacs",
    pic: "https://images.unsplash.com/photo-1525451350286-a21d5aef139c?w=500&auto=format&fit=crop&q=60",
    bio: "Creative digital artist"
  },
  {
    name: "Leira Cavia",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
    bio: "Lifestyle photographer"
  },
  {
    name: "Masuma Rahman",
    pic: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=500&auto=format&fit=crop&q=60",
    bio: "Fashion and runway model"
  },
  {
    name: "Jonas Jaeken",
    pic: "https://images.unsplash.com/photo-1767392060677-bb61631f538d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDF8dG93SlpGc2twR2d8fGVufDB8fHx8fA%3D%3D",
    bio: "Web developer and gamer"
  },
  {
    name: "Lucrezia Curnaldos",
    pic: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&auto=format&fit=crop&q=60",
    bio: "Marketing strategist"
  },
  {
    name: "Guenifi Ouassim",
    pic: "https://images.unsplash.com/photo-1767111392706-caf1d604385c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDJ8dG93SlpGc2twR2d8fGVufDB8fHx8fA%3D%3D",
    bio: "Crossfit trainer and nutrition coach"
  },
  {
    name: "Viktor Forgacs",
    pic: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=500&auto=format&fit=crop&q=60",
    bio: "Digital illustrator and concept artist"
  },
  {
    name: "Ariana Bloom",
    pic: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?q=80&w=687&auto=format&fit=crop",
    bio: "Lifestyle influencer and traveler"
  },
  {
    name: "Sofia Lane",
    pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop",
    bio: "Content creator and brand model"
  },
  {
    name: "Mila Hart",
    pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=687&auto=format&fit=crop",
    bio: "Fashion stylist and blogger"
  },
  {
    name: "Nova Reed",
    pic: "https://images.unsplash.com/photo-1767328706862-caad99c45ca5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    bio: "Creative artist and digital designer"
  }
];


function showUsers(arr) {
    arr.forEach(function(user){
        let cardWrapper = document.querySelector('.cardWrapper');

        let card = document.createElement('div');
        card.classList.add("card");

        let img = document.createElement('img');
        img.src = user.pic;

        let blur = document.createElement("div");
        blur.classList.add('blur');
        blur.style.backgroundImage = `url(${user.pic})`;

        let content = document.createElement("div");
        content.classList.add("content");
        
        let h2 = document.createElement("h2");
        h2.innerText = user.name;

        let p = document.createElement("p");
        p.innerText = user.bio;

        content.appendChild(h2);
        content.appendChild(p);
        
        card.appendChild(img);
        card.appendChild(blur);
        card.appendChild(content);

        cardWrapper.appendChild(card);
        
        document.body.appendChild(cardWrapper);
    })
}
showUsers(users);

let inp = document.querySelector('input');

inp.addEventListener("input", function(){
  let value = inp.value.toLowerCase();
  let newusers = users.filter((user)=>{
    return user.name.toLowerCase().startsWith(inp.value);
  });

  document.querySelector(".cardWrapper").innerHTML= "";
  showUsers(newusers);
})