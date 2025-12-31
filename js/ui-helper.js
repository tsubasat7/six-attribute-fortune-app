const UI = {
  show(id) {
    document.getElementById(id).classList.remove("hidden");
  },
  hide(id) {
    document.getElementById(id).classList.add("hidden");
  },
  setText(id, text) {
    document.getElementById(id).textContent = text;
  }
};
