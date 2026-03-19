//creo un oggetto di tipo DATA-> con una funzione costruttore
const oggettoData = new Date();
//per capire in che mese siamo
const meseArray = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
//creiamo gli appuntamenti dove ognuno è una stringa-> un array di array è ciò che ci serve
//[
//   [],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[]
//]
const appuntamenti = [];
const meseCorrente = oggettoData.getMonth();
const calcoliamoIlMeseCorrente = function () {
  const monthId = document.getElementById("monthId");
  const eccoIlMese = meseArray[meseCorrente];
  monthId.innerText = eccoIlMese;
};
//calcoliamo ora la data
calcoliamoIlMeseCorrente();
const calcoliamoIlGiorno = function () {
  const annoCorrente = oggettoData.getFullYear();
  //cerco l'ultimo giorno del mese corrente, tramite il primo del successivo
  const ultimoGiornoDelMese = new Date(annoCorrente, meseCorrente + 1, 0);
  //ora estrapolo il numero dei giorni per creare le celle necessarie
  const numeroDeiGiorni = ultimoGiornoDelMese.getDate();
  return numeroDeiGiorni;
};
const numeroDelleCelle = calcoliamoIlGiorno(); //-> celle che devo creare
console.log(numeroDelleCelle);
//appendiamo le celle
const creiamoLeCelleDelCalendario = function () {
  const celleDelCalendario = document.getElementById("celleDelCalendario");
  for (let i = 0; i < numeroDelleCelle; i++) {
    const celleGiorno = document.createElement("div"); //aggiongo la classe day
    celleGiorno.classList.add("day");
    const cellaGiornoValore = document.createElement("h3");
    cellaGiornoValore.innerText = i + 1;
    celleGiorno.appendChild(cellaGiornoValore);
    //evidenziamo il giorno di oggi
    if (i + 1 === oggettoData.getDate()) {
      celleGiorno.classList.add("colore-differente");
    }
    //rendiamo la cella cliccabile
    celleGiorno.addEventListener("click", function () {
      //ora evidenziamo la cella cliccata deselezionando le altre e porto il suo giorno nella sezione del form
      const precedenteSelezionata = document.querySelector(".day.selezionata");
      if (precedenteSelezionata !== null) {
        precedenteSelezionata.classList.remove("selezionata");
      }
      celleGiorno.classList.add("selezionata");
      const numeroDelGiornoCliccato = document.getElementById(
        "numeroDelGiornoCliccato",
      );
      numeroDelGiornoCliccato.innerText = i + 1;
      if (arrayDiAppuntamenti.length === 0) {
        nascondiAppuntamentiSeGiornataVuota();
      } else {
        mostraAppuntamenti();
      }
    });
    celleDelCalendario.appendChild(celleGiorno);
    appuntamenti.push([]); //ottengo un array per ogni cella
  }
  console.log(appuntamenti);
};
creiamoLeCelleDelCalendario();
//interagiamo con il Form attraverso il submit e inserire l'evento
const idForm = document.getElementById("idForm");
idForm.addEventListener("submit", function (e) {
  e.preventDefault(); //fermo l'aggiornamento del form
  console.log(2);
  //raccolgo i dati del form,compongo la stringa e la pusho nel suo array
  const nomeIdInput = document.getElementById("nomeId");
  const dataIdInput = document.getElementById("dataId");
  const oraIdInput = document.getElementById("oraId");
  const nomeId = nomeIdInput.value;
  const dataId = dataIdInput.value;
  const oraId = oraIdInput.value;
  const stringaAppuntamento = `${nomeId};${dataId};${oraId}`;
  const numeroDelGiornoCliccato = document.getElementById(
    "numeroDelGiornoCliccato",
  );
  const numeroGiorno = numeroDelGiornoCliccato.innerText;
  let numeroGiornoAsNumber = parseInt(numeroGiorno);
  numeroGiornoAsNumber--;
  appuntamenti[numeroGiornoAsNumber] = stringaAppuntamento;
  const pallino = document.createElement("span");
  pallino.classList.add("pallino");
  const cellaSelezionataPrecedentemente =
    document.querySelector(".selezionata");
  cellaSelezionataPrecedentemente.appendChild(pallino);
  filtraAppuntamenti();
  mostraAppuntamenti();
  idForm.reset();
});
const filtraAppuntamenti = function () {
  const lista = document.getElementById("listaAppuntamentiGiornata");
  lista.innerHTML = "";
  const cellaSelezionata = document.querySelector(".day.selezionata");
  if (!cellaSelezionata) {
    alert("Seleziona un giorno!");
    return;
  }
  const indiceCassetto = parseInt(cellaSelezionata.dataset.index);
  const arrayDiAppuntamenti = appuntamenti[indiceCassetto];

  lista.innerHTML = "";

  for (let i = 0; i < arrayDiAppuntamenti.length; i++) {
    const nuovoElementoLista = document.createElement("li");
    nuovoElementoLista.innerText = arrayDiAppuntamenti[i];
    lista.appendChild(nuovoElementoLista);
  }
};

const mostraAppuntamenti = function () {
  const divAppuntamentiGiornata = document.getElementById(
    "listaAppuntamentiGiornata",
  );
  divAppuntamentiGiornata.style.display = "block";
};
const nascondiAppuntamentiSeGiornataVuota = function () {
  const divAppuntamentiGiornata = document.getElementById(
    "listaAppuntamentiGiornata",
  );
  divAppuntamentiGiornata.style.display = "none";
};
