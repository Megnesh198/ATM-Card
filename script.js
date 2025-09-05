const card = document.getElementById("card");
const cardNumber = document.getElementById("card-number");
const cardName = document.getElementById("card-name");
const cardExpiry = document.getElementById("card-expiry");
const cardCVV = document.getElementById("card-cvv");

document.getElementById("input-number").addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, '').substring(0, 16);
  value = value.replace(/(.{4})/g, '$1 ').trim();
  cardNumber.textContent = value || "#### #### #### ####";
});

document.getElementById("input-name").addEventListener("input", (e) => {
  cardName.textContent = e.target.value.toUpperCase() || "CARDHOLDER NAME";
});

document.getElementById("input-expiry").addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, '').substring(0, 4);
  if (value.length > 2) value = value.slice(0, 2) + '/' + value.slice(2);
  cardExpiry.textContent = value || "MM/YY";
});

document.getElementById("input-cvv").addEventListener("focus", () => {
  card.style.transform = "rotateY(180deg)";
});
document.getElementById("input-cvv").addEventListener("blur", () => {
  card.style.transform = "rotateY(0deg)";
});

document.getElementById("input-cvv").addEventListener("input", (e) => {
  cardCVV.textContent = e.target.value || "CVV";
});
