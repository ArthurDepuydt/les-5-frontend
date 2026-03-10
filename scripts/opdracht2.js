const userInputAfdeling = prompt(
  "Over welke afdeling wil je meer informatie? Kies uit: [marketing / sales / customer-service]",
);
console.log(userInputAfdeling);

if (
  userInputAfdeling === "marketing" ||
  userInputAfdeling === "sales" ||
  userInputAfdeling === "customer-service"
) {
  console.log(
    `Je koos ${userInputAfdeling}. ${departments[userInputAfdeling].description}`,
  );
} else {
  document.getElementById("error-message").textContent =
    "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.";
}
