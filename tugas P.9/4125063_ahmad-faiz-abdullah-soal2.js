/*
Nama  : Ahmad Faiz Abdullah
NIM   : 41215063
Soal 2: Kalkulator Sederhana
*/

const angka1 = 10;
const angka2 = 4;
const operator = "*";

switch (operator) {
    case "+":
        console.log(angka1 + angka2);
        break;
    case "-":
        console.log(angka1 - angka2);
        break;
    case "*":
        console.log(angka1 * angka2);
        break;
    case "/":
        if (angka2 !== 0) {
            console.log(angka1 / angka2);
        } else {
            console.log("Tidak bisa membagi dengan nol!");
        }
        break;
    default:
        console.log("Operator tidak valid!");
        break;
}
