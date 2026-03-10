console.log(
  "De afdeling Sales heeft " +
    departments.sales.numberOfEmployees +
    " medewerkers",
);

console.log(
  "Marketing is een leuke afdeling om te werken. " +
    departments.marketing.description +
    ".",
);

console.log(
  "De afdeling Customer Service heeft " +
    departments["customer-service"].numberOfEmployees +
    " medewerkers.",
);

console.log(
  "Sales is een uitdagende afdeling om te werken als Verkoopmanager. " +
    departments.sales.jobs[1].description,
);
