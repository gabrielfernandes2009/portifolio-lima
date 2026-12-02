const printButton = document.getElementById("print-portfolio");

if (!(printButton instanceof HTMLButtonElement)) {
    throw new Error("Botão de impressão não encontrado.");
}

printButton.addEventListener("click", () => window.print());
