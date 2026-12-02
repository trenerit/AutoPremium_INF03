
let auta = [
    'auto1.png',
    'auto2.png',
    'auto3.png',
    'auto4.png',
    'auto5.png',
    'auto6.png',
];

let model = [
    'Model 1',
    'Model 2',
    'Model 3',
    'Model 4',
    'Model 5',
    'Summer Edition',
];

let ceny = [
    79900,
    109900,
    139900,
    189900,
    169900,
    159900
]

let prev = document.querySelector('#prev');
let next = document.querySelector('#next');

prev.addEventListener('click', prevAuto);
next.addEventListener('click', nextAuto);

var countAuto = 0;

function prevAuto() {
    if (countAuto > 0) {
        countAuto--;
    } else {
        countAuto = 5;
    }
    podmien(countAuto);
    console.log(countAuto);
}

function nextAuto() {
    if (countAuto < 5) {
        countAuto++;
    } else {
        countAuto = 0;
    }
    podmien(countAuto);
    console.log(countAuto);
}


function podmien(numberAuto) {
    let big = document.querySelector('#big');
    big.src = auta[numberAuto];

    let modelPlace = document.querySelector('.model');
    modelPlace.innerHTML = model[numberAuto];

    let priceSam = document.querySelector('#price span');
    priceSam.innerHTML = ceny[numberAuto];
}

// Kalkulator dodatków - strona dealer samochodów (JS).

let htmlAuta = '';

for (let i = 0; i <= 5; i++) {
    htmlAuta += '<img onclick="podmien(' + i + ')" src="' + auta[i] + '" width="120">';
}

document.querySelector('#small').innerHTML = htmlAuta;

// tu jest calc dodatkowego wyposazenia

let btn = document.querySelector('.box-btn button');

btn.addEventListener('click', () => {

    let cenaBaza = parseFloat(document.querySelector('#price span').innerText);

    if (document.querySelector('#klimatyzacja').checked) {
        cenaBaza += 3000;
    }

    if (document.querySelector('#nawigacja').checked) {
        cenaBaza += 2500;
    }

    if (document.querySelector('#alusy').checked) {
        cenaBaza += 4500;
    }

    document.querySelector('#resultCalc').innerHTML = cenaBaza;
});