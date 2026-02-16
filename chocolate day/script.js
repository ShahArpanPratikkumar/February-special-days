

const chocolates = document.querySelectorAll(".choc");
const label = document.getElementById("label");

chocolates.forEach(choc => {

  choc.addEventListener("mouseenter", ()=>{
    showText(choc);
  });

  choc.addEventListener("mouseleave", hideText);

  choc.addEventListener("click", ()=>{
    showText(choc);

    setTimeout(hideText,2000);
  });

});

function showText(choc){
  label.innerText = choc.dataset.text;
  label.style.display = "block";
}

function hideText(){
  label.style.display = "none";
}


document.body.addEventListener("click", ()=>{

  const music = document.getElementById("bgMusic");

  if(music.paused){
    music.play();
  }

},{ once:true });



function setName(){

  const name = document.getElementById("nameInput").value;

  if(name.trim()===""){
    alert("Please enter name ❤️");
    return;
  }

  document.getElementById("message").innerHTML = `
    Happy Chocolate Day 🍫💖 <br/>
    For You ${name} 💕 <br/>
    From Arpan 😊
  `;
}


setInterval(()=>{

  const heart = document.createElement("span");

  heart.innerHTML = "❤️";

  heart.style.left = Math.random()*100 + "vw";
  heart.style.fontSize = (15 + Math.random()*20) + "px";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },6000);

},400);


function sharePage(){

  const url = window.location.href;

  if(navigator.share){

    navigator.share({
      title:"Chocolate Day 💖",
      text:"A sweet surprise for you 💕",
      url:url
    });

  }else{

    navigator.clipboard.writeText(url);

    alert("Link Copied ❤️ Share with your special one!");

  }
}
