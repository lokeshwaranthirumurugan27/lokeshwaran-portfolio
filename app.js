// Small progressive enhancement; the portfolio remains fully readable without JavaScript.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
