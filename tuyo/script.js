// ===============================================
// CURSOR Y CONSOLA
// ===============================================
let consola = document.getElementById("console");
let cursor = document.createElement("span");
cursor.classList.add("cursor");
consola.appendChild(cursor);

// ===============================================
// ANIMACIÓN OTOÑAL + CORAZONES EXPLOTANDO
// ===============================================
function animacionOtonio() {
    const cont = document.getElementById("autumn-container");

    const hojas = ["🍁", "🍂", "🍃"];
    const colores = ["#FF8C42", "#D2691E", "#CD853F", "#FFB347"];

    setInterval(() => {
        let elem;
        let rng = Math.random();

        // 20% corazones que explotan
        if (rng < 0.20) {
            elem = document.createElement("div");
            elem.classList.add("heart-burst");
            elem.textContent = "💖";
            elem.style.fontSize = (25 + Math.random() * 20) + "px";
            elem.style.left = Math.random() * 100 + "%";
            elem.style.top = "80%";
            elem.style.animation = "explodeHeart 1s ease-out";
        }
        // 80% hojas otoñales cayendo
        else {
            elem = document.createElement("div");
            elem.classList.add("leaf");
            elem.textContent = hojas[Math.floor(Math.random() * hojas.length)];
            elem.style.color = colores[Math.floor(Math.random() * colores.length)];
            elem.style.fontSize = (20 + Math.random() * 30) + "px";
            elem.style.left = Math.random() * 100 + "%";
            elem.style.animation = `fallLeaf ${4 + Math.random() * 4}s linear`;
        }

        cont.appendChild(elem);
        setTimeout(() => elem.remove(), 6000);

    }, 300);
}

// ===============================================
// TEXTO QUE SE ESCRIBE POCO A POCO (TYPEWRITER)
// ===============================================

// 👉 AQUÍ CAMBIAS TU MENSAJE
let texto = [
    "",
    "Hola mi ratita",
    "Quería decirte algo muy especial...",
    "",
    "Gracias por estar conmigo, por tu paciencia y tu cariño.",
    "Eres una persona magnifica.",
    "",
    "Eres lo mas importante en mi vida",
    "Con la que me gusta pelear jjj🍁",
    "Mi corazón que siempre por tu cun tu cun por vos.",
    "",
    "Te quiero más de lo que puedo escribir ✨",
    "",
    "Te adoro princesa...",
    "Ta medio rara la obra pero nose como demostrar que la quiero jjj"
];

let i = 0;

function typewriter() {
    if (i < texto.length) {
        cursor.insertAdjacentHTML(
            "beforebegin",
            `<span style="color:#ffccda; text-shadow:0 0 12px #ff80a6;">${texto[i]}</span>\n`
        );
        i++;
        setTimeout(typewriter, 350);
    }
}

// ===============================================
// INICIAR ANIMACIONES
// ===============================================
animacionOtonio();          // hojas + corazones
setTimeout(typewriter, 1500); // texto después de 1.5 s

// ===============================================
// AUDIO EN MÓVILES
// ===============================================
document.addEventListener("click", () => {
    document.getElementById("audio").play();
});