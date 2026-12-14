// Indexul raspunsului corect pentru fiecare intrebare
const corecte = [1, 0, 2, 0, 1, 2, 0, 1, 2, 0];
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

quiz.addEventListener("submit", function (e) {
  e.preventDefault();
  let puncte = 0;
  corecte.forEach(function (corect, i) {
    const ales = Number(quiz.elements["q" + (i + 1)].value);
    const intrebare = quiz.querySelectorAll(".question")[i];
    intrebare.classList.toggle("ok", ales === corect);
    intrebare.classList.toggle("gresit", ales !== corect);
    if (ales === corect) puncte++;
  });
  let mesaj = "Mai exersează și încearcă din nou.";
  if (puncte >= 3) mesaj = "Rezultat mediu, mai ai de învățat.";
  if (puncte >= 5) mesaj = "Rezultat bun, mai ai puțin de învățat.";
  if (puncte >= 8) mesaj = "Excelent!";
  if (puncte >= 10) mesaj = "Perfect!";
  result.textContent = "Punctajul tău: " + puncte + " din " + corecte.length + " (" + puncte * 10 + "%). " + mesaj;
});

quiz.addEventListener("reset", function () {
  result.textContent = "";
  quiz.querySelectorAll(".question").forEach(function (q) {
    q.classList.remove("ok", "gresit");
  });
});
