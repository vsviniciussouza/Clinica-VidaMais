// Sugestão automática de especialidade
document.getElementById("sintoma").addEventListener("input", function () {
  const sintoma = this.value.toLowerCase();
  const campoEspecialidade = document.getElementById("especialidade");

  if (sintoma.includes("peito") || sintoma.includes("coração")) {
    campoEspecialidade.value = "Cardiologia";
  } else if (sintoma.includes("criança") || sintoma.includes("febre")) {
    campoEspecialidade.value = "Pediatria";
  } else if (sintoma.includes("osso") || sintoma.includes("joelho")) {
    campoEspecialidade.value = "Ortopedia";
  } else if (sintoma.includes("pele") || sintoma.includes("mancha")) {
    campoEspecialidade.value = "Dermatologia";
  } else {
    campoEspecialidade.value = "Clínica Geral";
  }
});


const form = document.getElementById("formAgendamento");

form.addEventListener("input", function (e) {
  if (!e.target.checkValidity()) {
    e.target.style.border = "2px solid red";
  } else {
    e.target.style.border = "2px solid green";
  }
});


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const progresso = document.getElementById("progresso");
  const dialog = document.getElementById("dialogConfirmacao");
  const msg = document.getElementById("mensagemConfirmacao");
  const nome = document.getElementById("nome").value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;

  let valor = 0;
  progresso.value = 0;

  const intervalo = setInterval(() => {
    valor += 10;
    progresso.value = valor;
    if (valor >= 100) {
      clearInterval(intervalo);
      msg.textContent = `Agendamento confirmado, ${nome}! Sua consulta será em ${data} às ${hora}.`;
      dialog.showModal();
    }
  }, 200);
});


document.getElementById("fecharDialog").addEventListener("click", () => {
  document.getElementById("dialogConfirmacao").close();
});
