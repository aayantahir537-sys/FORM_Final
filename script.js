function nextPage(n) {
  document.getElementById("page" + n).classList.remove("active");
  document.getElementById("page" + (n + 1)).classList.add("active");

  if (n === 2) {
    document.getElementById("f_name").value =
      document.getElementById("name").value;
    document.getElementById("f_feel").value =
      document.getElementById("feel").value;
    document.getElementById("f_msg").value =
      document.getElementById("msg").value;
    document.getElementById("f_deep").value =
      document.getElementById("deep").value;
  }
}

/* Floating hearts */
for (let i = 0; i < 20; i++) {
  let h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = "❤";
  h.style.left = Math.random() * 100 + "%";
  h.style.animationDelay = Math.random() * 5 + "s";
  h.style.fontSize = 15 + Math.random() * 20 + "px";
  document.body.appendChild(h);
}
