const userInputJob = prompt(
  `Je koos ${userInputAfdeling}. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in. 0: ${departments[userInputAfdeling].jobs[0].title}, 1: ${departments[userInputAfdeling].jobs[1].title}, 2: ${departments[userInputAfdeling].jobs[2].title}, 3: ${departments[userInputAfdeling].jobs[3].title}`,
);
console.log(userInputJob);

if (Number(userInputJob) >= 0 && Number(userInputJob) <= 3) {
  console.log(
    `Je koos ${departments[userInputAfdeling].jobs[userInputJob].title}. Een uitdagende rol! ${departments[userInputAfdeling].jobs[userInputJob].description}`,
  );
} else {
  document.getElementById("error-message").textContent =
    "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.";
}

console.log(userInputJob);
