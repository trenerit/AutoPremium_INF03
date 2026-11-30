function podmien(numberAuto) {
    let big = document.querySelector('#big');
    big.src = auta[numberAuto];
    }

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

let htmlAuta = '';

for(let i = 0; i <= 5; i++) {
    htmlAuta += '<img onclick="podmien('+ i +')" src="'+ auta[i] +'" width="120">';
}

document.querySelector('#small').innerHTML = htmlAuta;