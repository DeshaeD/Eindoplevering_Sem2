
//Alert die wordt aangeroepen zodra pagina is geladen
function showAlert() {
    alert("Zorg ervoor dat deze window in fullscreen staat zodat de buttons niet raar overlappen!");
}



function addButton(){
  //Check of list bestaat
const list = document.getElementById("ItemList");
if (!list) return;

//Check alle items die in "Itemlist" bestaan + bijhouden van index
const existingItems = list.querySelectorAll(":scope > div");
const index = existingItems.length + 1;


const itemDiv = document.createElement("div");
itemDiv.id = "item" + index;


//Maak checkbox voor elk item, geeft passend label + id
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.id = 'checkbox' + index + '.1';
const labelText = document.createTextNode(" " + "Item" + " " +index + " ");

//Maakt toggle button aan, geeft de gemaakte toggle ook passende function
const dropdownLink = document.createElement("img");
dropdownLink.src = "Arrow.png";
dropdownLink.className = "Dropdown";

//mbv. AI gedaan. Gebruikte syntax begrijp ik niet helemaal
dropdownLink.addEventListener("click", function(e) {
    e.preventDefault();
    if (typeof hiddenToggle === "function") hiddenToggle(index); 
    });

//Maakt div met id "Subitems"
const subitems = document.createElement("div");
subitems.id = "Subitems-" + index;
subitems.setAttribute("data-id", index);
//Maakt element "p" aan, voegt index en textcontent toe en linkt "addTask" aan click event
const addSub = document.createElement("p");
addSub.id = "subitemAdd-" + index;
addSub.textContent = "Voeg een subitem toe:";

addSub.addEventListener("click", function() {
    if (typeof addTask === "function") addTask(index); 
    });
//ItemDiv krijgt checkbox, labeltext, dropdown en subitems. Subitems krijgt addSub
    itemDiv.appendChild(checkbox);
    itemDiv.appendChild(labelText);
    itemDiv.appendChild(dropdownLink);
  
    itemDiv.appendChild(subitems);
    subitems.appendChild(addSub);
//Itemlist krijgt itemDiv (Alle elementen worden samengebonden en toegevoegd)
list.appendChild(itemDiv);
}

function addTask(index) {
// deze list houdt hoeveelheid subitems bij, adhv index
const list = document.querySelector('[data-id="' + index + '"]');
if (!list) return;

// aantal bestaande subitems
const existingTasks = list.querySelectorAll(":scope > div");
const addIndex = existingTasks.length + 1;

// maak nieuwe task
const taskDiv = document.createElement("div");
taskDiv.id = "task" + index + "-" + addIndex;

// checkbox
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.id = 'checkbox' + index + '.' + addIndex;

// label
const labelTask = document.createTextNode("Subitem " + addIndex + " ");

// Samenbinden van elementen voor subitem
taskDiv.appendChild(checkbox);
taskDiv.appendChild(labelTask);
list.appendChild(taskDiv);
}


//Toggle voor visibility van "subitems"
function hiddenToggle(index){

//Toggle selecteert alle subitems via queryselector
var toggle = document.querySelector('[data-id="' + index + '"]');

//als subitems zichtbaar is, wordt het "hidden" en vice versa
if (toggle.style.display === "none") {
    toggle.style.display = "block";
  } else {
    toggle.style.display = "none";
  }
}

function setDateTime() {
//pullt huidige datum
const now = new Date();

    // array dagen en maanden (Nederlands, anders wordt het in het Engels gedisplayed.)
    const dagen = ["Zondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrijdag","Zaterdag"];
    const maanden = ["Januari","Februari","Maart","April","Mei","Juni","Juli","Augustus","September","Oktober","November","December"];

  //getDay pullt een nummer die overeenkomt met dag van de week (0=zo, 1=ma, etc) die later wordt gebruikt om een kloppende dagnaam te selecteren uit de array
    const dagNaam = dagen[now.getDay()];
  //Zelfde als dagNaam, alleen hier geen vertaling van nummers, aangezien je gewoon een nummer wilt
    const dagNummer = now.getDate();
  //Zelfde verhaal als dagNaam
    const maandNaam = maanden[now.getMonth()];
  //Elementen "Dag" en "Datum" krijgen bijbehorende datum
    document.getElementById("dag").textContent = dagNaam;
    console.log("Test");
    document.getElementById("datum").textContent = dagNummer + " " + maandNaam;

  //Selecteert huidige dag mbh. data-day, verandert achtergrond en tekstkleur van die dag.
    const huidigeDagSelector = '#Agenda td[data-day="' + dagNummer + '"]';
    const huidigeDag = document.querySelector(huidigeDagSelector);
    if(!huidigeDag) return;
  //styling van de befaamde dag
    if (huidigeDag) {
    huidigeDag.style.backgroundColor = "#924848";
    huidigeDag.style.color = "#FFF5EA";
    }
}



//addLargeTask --> hoort eigenlijk geen subitems te hebben, maar zonder doet hij het niet voor een of andere reden
function addLTask(){
//Check of list bestaat in "selectDag"
const list = document.getElementById("selectDag");
if (!list) return;



//Check alle items die in "Itemlist" bestaan + bijhouden van index
//Hulp gevraagd aan AI over hoe ik een list bij kan houden, de regel hieronder is wat er uitkwam. Misschien kan het makkelijker, maar hij doet het
const existingItems = list.querySelectorAll(":scope > div");
const indexAg = existingItems.length + 1;

//Maakt div, voegt id toe
const itemDiv = document.createElement("div");
itemDiv.id = "item" + indexAg;


//Maakt div met id "Mainitems(index)"
const Mainitems = document.createElement("div");
Mainitems.id = "Mainitems-" + indexAg;
Mainitems.setAttribute("data-id", indexAg);

//Maakt de tekst "voeg een subitem toe" + geeft de bijbehorende function
const addElem = document.createElement("p");
addElem.id = "ItemAdd-" + indexAg;
addElem.textContent = "Voeg een subitem toe:";

const labelText = document.createTextNode("Item " + indexAg + " ");

addElem.addEventListener("click", function() {
    if (typeof addTask === "function") addTask(indexAg); 
    });
  
  itemDiv.appendChild(labelText);
  itemDiv.appendChild(Mainitems);
  Mainitems.appendChild(addElem);

list.appendChild(itemDiv);
}


function NotesVoorCurrDag(){
  const list = document.getElementById("NotesVoorCurrDag");
  if (!list) return;

  const existingItems = list.querySelectorAll(":scope > div");
  const indexNote = existingItems.length + 1;
}


//Wilde weten hoe ik via het selecteren van <td> de bijbehorende tasks van die dag kon displayen. AI kwam met een stappenplan, waarvan dit stap 1 was. Ik heb geen flauw idee wat het doet, dus heb ik het niet gebruikt. Selecteren van de TD laat ik dus zitten zodat hier niet te veel tijd ingaat

// function ensureDataDayAttrib(){
//   document.querySelectorAll('#Agenda td').forEach(tfd => {
//     const txt = td.textContent.trim();
//     if (/^\d+$/.test(txt) && !td.dataset.day) {
//       td.dataset.day = txt;
//     }
//   });
// }
//ensureDataDayAttrib();


//Soortgelijk verhaal met deze functie die ervoor moet zorgen dat in Notes.html het geselecteerde item een outline krijgt.

// function SelectContentNotes(){
//    const list = document.getElementById("ItemListNotes"); 
//   if (!list) return;


  
//   addEventListener("click", function() {
    
//   });

// }
