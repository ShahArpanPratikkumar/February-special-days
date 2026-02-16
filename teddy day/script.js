function showWish() {
  const wishes = [
    "Happy Teddy Day! 🧸 You are my favorite comfort 💖",
    "Sending you a soft teddy hug full of love 🤗",
    "Just like a teddy, you make everything warm and happy 🥰",
    "This teddy carries all my love for you 💝",
    "No distance can stop this teddy hug 🧸❤️"
  ];

  const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
  document.getElementById("wishText").innerText = randomWish;
}
