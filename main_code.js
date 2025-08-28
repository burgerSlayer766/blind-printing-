
let inputLetter = document.querySelector('#lol_input_letter');
let randomLetter = document.querySelector('#lol_random_letter');
let numberLine = document.getElementById("element").innerHTML = "введите номер строки";
let NumberOfElements = document.getElementById("elementProgress").innerHTML = "введите количество элементов "
let enterLineNumber = document.querySelector('#linenumber');
let quantity = document.querySelector('#Number')
let startButton = document.querySelector('#start');
let buttonCheckText = document.querySelector('#lol_button_check_text');
let lolTime = document.querySelector('#lol_time');
let text = document.getElementById("elementProgress");

randomLetter.disabled = true;



inputLetter.style.visibility = 'hidden'
lolTime.style.visibility = 'hidden'
randomLetter.style.visibility = 'hidden'
buttonCheckText.style.visibility = 'hidden'


startButton.addEventListener('click', startBut);
buttonCheckText.addEventListener('click', game_blind_printing);

let allLineKeyboard = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l',];
let upLineKeyboard = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']
let midLineKeyboard = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
let bottomLineKeyboard = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
let mathLetterRandom;
let meaning;
let strAbcLetter = "";
let sum1 = 1;
let startTime;
let seconds;
let summer;
let po;

let timerID = setInterval((Name), 1000);


function noselect() {
    return false;
}

let numbOfValues1 = quantity.value;
function randomizervalues(A) {
    element.style.visibility = 'hidden'
    enterLineNumber.style.visibility = 'hidden'
    startButton.style.visibility = 'hidden'
    inputLetter.style.visibility = 'visible'
    lolTime.style.visibility = 'visible'
    randomLetter.style.visibility = 'visible'
    buttonCheckText.style.visibility = 'visible'

    let b = A;
    numbOfValues1;

    for (n = 0; n < numbOfValues1; n++) {
        mathLetterRandom = getRandomInt(b.length - 1);
        strAbcLetter += b[mathLetterRandom];
        randomLetter.value = strAbcLetter;
    }

    enterLineNumber.value = ''
}

function getRandomInt(maximal) {
    return Math.floor(Math.random() * maximal);
}
function lol() {
    lol_input_letter.value = ""
    location.reload();
}

function game_blind_printing() {
    meaning = lol_input_letter.value;
    console.log(meaning)
    if (strAbcLetter != meaning) {
        text.innerHTML = "lose"
        lol_input_letter.value = ""
        setTimeout(lol, 1000);
    } else {
        document.getElementById("elementProgress").innerHTML = "win"
        console.log(meaning)
        setTimeout(lol, 1000);
    }
}
function Name() {
    summer = sum1++;
    lolTime.value = (summer + " seconds ")
}

function startBut() {
    location.reload();
}


let LineNumber = enterLineNumber.value;

switch (LineNumber) {
    case '1':
        randomizervalues(upLineKeyboard)

        break;
    case '2':
        randomizervalues(midLineKeyboard)
        break;
    case '3':
        randomizervalues(bottomLineKeyboard)
        break;
    case 'all':
        randomizervalues()
        break
}



























