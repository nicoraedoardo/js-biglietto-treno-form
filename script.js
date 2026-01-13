const button = document.getElementById("calcBtn");

button.addEventListener("click", function () {
  const km = parseFloat(document.getElementById("km").value);
  const age = parseInt(document.getElementById("age").value);

  const pricePerKm = 0.21;
  let price = km * pricePerKm;

  const isMinor = age < 18;
  const isOver65 = age > 65;

  if (isMinor) {
    price *= 0.8; // sconto 20%
  } else if (isOver65) {
    price *= 0.6; // sconto 40%
  }

  console.log("Prezzo finale:", price.toFixed(2), "€");
});
