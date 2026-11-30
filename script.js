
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

let prev = document.querySelector('#prev');
let next = document.querySelector('#next');

prev.addEventListener('click', prevAuto);
next.addEventListener('click', nextAuto);

var countAuto = 0;

function prevAuto() {
    if(countAuto > 0) {
        countAuto--;
    } else {
        countAuto = 5;
    }
    podmien(countAuto);
    console.log(countAuto);
}

function nextAuto() {
    if(countAuto < 5) {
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
    }


let htmlAuta = '';

for(let i = 0; i <= 5; i++) {
    htmlAuta += '<img onclick="podmien('+ i +')" src="'+ auta[i] +'" width="120">';
}

document.querySelector('#small').innerHTML = htmlAuta;