const navLinks = document.querySelectorAll('.navbar a');
const navbar = document.querySelector('.navbar');

navLinks.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const id = this.getAttribute('href');
    const target = document.querySelector(id);
    if (!target) return;

    const offset = navbar.offsetHeight;
    const top = target.getBoundingClientRect().top + window.pageYOffset;

    window.scrollTo({
      top: top - offset,
      behavior: 'smooth'
    });
  });
});

const QUESTION_POOL = [
  { id: 1, q: "Czym jest baza danych?", a:{a:"Program komputerowy",b:"Uporządkowany zbiór danych",c:"System operacyjny",d:"Język programowania"}, correct:"b"},
  { id: 2, q: "Co oznacza skrót DBMS?", a:{a:"Digital Base Management",b:"Database Management System",c:"Data Memory System",d:"Database Model Structure"}, correct:"b"},
  { id: 3, q: "Rekord w bazie danych to:", a:{a:"Kolumna tabeli",b:"Cała tabela",c:"Wiersz tabeli",d:"Nazwa encji"}, correct:"c"},
  { id: 4, q: "Inna nazwa rekordu to:", a:{a:"Encja",b:"Atrybut",c:"Krotka",d:"Relacja"}, correct:"c"},
  { id: 5, q: "Encja w bazie danych to:", a:{a:"Relacja między tabelami",b:"Tabela reprezentująca obiekt",c:"Typ danych",d:"Indeks"}, correct:"b"},
  { id: 6, q: "Atrybut to:", a:{a:"Wiersz tabeli",b:"Kolumna tabeli",c:"Klucz główny",d:"Relacja"}, correct:"b"},
  { id: 7, q: "Dziedzina atrybutu to:", a:{a:"Typ danych",b:"Zakres dopuszczalnych wartości",c:"Nazwa encji",d:"Typ relacji"}, correct:"b"},
  { id: 8, q: "Klucz główny (Primary Key):", a:{a:"Może się powtarzać",b:"Jest unikalny w tabeli",c:"Może być NULL",d:"Zmienia się w czasie"}, correct:"b"},
  { id: 9, q: "Która cecha NIE dotyczy klucza głównego?", a:{a:"Unikalność",b:"Brak wartości NULL",c:"Zmienność w czasie",d:"Prostota"}, correct:"c"},
  { id:10, q:"Klucz obcy (Foreign Key) służy do:", a:{a:"Identyfikacji rekordu",b:"Łączenia tabel",c:"Tworzenia indeksu",d:"Określenia typu danych"}, correct:"b"},
  { id:11, q:"Relacja 1:n oznacza:", a:{a:"Jeden do jednego",b:"Jeden do wielu",c:"Wiele do wielu",d:"Brak relacji"}, correct:"b"},
  { id:12, q:"Relacja n:m wymaga:", a:{a:"Dodatkowego indeksu",b:"Tabeli słownikowej",c:"Tabeli łącznikowej",d:"Tylko jednej tabeli"}, correct:"c"},
  { id:13, q:"Tabela łącznikowa zawiera:", a:{a:"Tylko klucz główny",b:"Tylko jeden klucz obcy",c:"Dwa klucze obce",d:"Brak kluczy"}, correct:"c"},
  { id:14, q:"Integralność encji oznacza:", a:{a:"Istnienie klucza głównego",b:"Istnienie klucza obcego",c:"Brak wartości NULL",d:"Poprawny typ danych"}, correct:"a"},
  { id:15, q:"Integralność referencyjna dotyczy:", a:{a:"Typów danych",b:"Poprawności kluczy obcych",c:"Indeksów",d:"Relacji 1:1"}, correct:"b"},
  { id:16, q:"Normalizacja bazy danych służy do:", a:{a:"Przyspieszenia zapytań",b:"Usuwania anomalii i redundancji",c:"Dodawania tabel",d:"Usuwania danych"}, correct:"b"},
  { id:17, q:"Anomalia wstawiania to:", a:{a:"Utrata danych",b:"Brak możliwości dodania danych",c:"Duplikacja rekordów",d:"Błąd systemu"}, correct:"b"},
  { id:18, q:"Anomalia modyfikacji występuje gdy:", a:{a:"Trzeba zmienić dane w wielu miejscach",b:"Usuwa się dane",c:"Brak relacji",d:"Wartość jest NULL"}, correct:"a"},
  { id:19, q:"Anomalia usuwania powoduje:", a:{a:"Duplikację danych",b:"Utratę dodatkowych informacji",c:"Brak klucza obcego",d:"Brak klucza głównego"}, correct:"b"},
  { id:20, q:"Pierwsza postać normalna (1NF) wymaga:", a:{a:"Klucza głównego",b:"Klucza obcego",c:"Relacji",d:"Indeksu"}, correct:"a"},
  { id:21, q:"Druga postać normalna (2NF) oznacza:", a:{a:"Brak klucza głównego",b:"Pełną zależność od całego klucza",c:"Brak klucza obcego",d:"Jedną tabelę"}, correct:"b"},
  { id:22, q:"BCNF to:", a:{a:"Zaostrzenie postaci normalnej",b:"Typ relacji",c:"Typ indeksu",d:"Rodzaj diagramu"}, correct:"a"},
  { id:23, q:"ERD to:", a:{a:"Kod SQL",b:"Diagram encji i relacji",c:"Nazwa tabeli",d:"Typ indeksu"}, correct:"b"},
  { id:24, q:"Model ANSI/SPARC ma poziomy:", a:{a:"2",b:"3",c:"4",d:"1"}, correct:"b"},
  { id:25, q:"Architektura jednowarstwowa oznacza:", a:{a:"Wszystko na jednym komputerze",b:"Tylko serwer",c:"3 warstwy",d:"Chmurę"}, correct:"a"},
];

let quizQuestions, current, answers;

function startQuiz() {
  quizQuestions = [...QUESTION_POOL]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  current = 0;
  answers = {};

  document.getElementById("quiz-screen").style.display = "block";
  document.getElementById("quiz-result").style.display = "none";

  renderQuestion();
}

const qEl = document.getElementById("quiz-question");
const aEl = document.getElementById("quiz-answers");
const pEl = document.getElementById("quiz-progress");
const idEl = document.getElementById("quiz-id");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function renderQuestion() {
  const q = quizQuestions[current];
  pEl.textContent = `Pytanie ${current + 1} / ${quizQuestions.length}`;
  idEl.textContent = `ID pytania: ${q.id}`;
  qEl.textContent = q.q;

  aEl.innerHTML = Object.entries(q.a).map(([k,v]) => `
    <label>
      <input type="radio" name="ans" value="${k}" ${answers[current]===k?"checked":""}>
      ${k}) ${v}
    </label>
  `).join("");

  prevBtn.disabled = current === 0;
  nextBtn.textContent = current === quizQuestions.length - 1 ? "Zakończ" : "Dalej";
}

aEl.addEventListener("change", e => answers[current] = e.target.value);

prevBtn.onclick = () => { current--; renderQuestion(); };
nextBtn.onclick = () => current < quizQuestions.length - 1 ? (current++, renderQuestion()) : finishQuiz();

function finishQuiz() {
  let score = 0;
  let html = `<h2>Twój wynik: `;

  quizQuestions.forEach((q,i)=>{
    if(answers[i]===q.correct) score++;
  });

  html += `${score}/5</h2><div class="quiz-summary">`;

  quizQuestions.forEach((q,i)=>{
    html += `
      <h3>ID ${q.id}: ${q.q}</h3>
      <p class="${answers[i]===q.correct?'answer-correct':'answer-wrong'}">
        Twoja odpowiedź: ${answers[i] ? q.a[answers[i]] : 'brak odpowiedzi'}<br>
        Poprawna odpowiedź: ${q.correct}) ${q.a[q.correct]}
      </p>
    `;
  });

  html += `<button class="restart-btn" onclick="startQuiz()">Rozpocznij quiz ponownie</button></div>`;

  document.getElementById("quiz-screen").style.display = "none";
  const res = document.getElementById("quiz-result");
  res.innerHTML = html;
  res.style.display = "block";
}

startQuiz();