document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".link-card");

  links.forEach(card => {
    const url = card.dataset.url;
    if (!url) return;

    // HEADでオンライン判定
    fetch(url, { method: "HEAD", mode: "no-cors" })
      .then(() => {
        card.classList.add("online");
      })
      .catch(() => {
        card.classList.add("offline");
      });
  });
});
