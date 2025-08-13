let Kata1 = "Jokowi"
let kata2 = "Mulyono"
let hasil = Kata1 + kata2

const panjang1 = hasil.length
console.log("Nomor 1:")
console.log("Gabungan :" + hasil + " Panjang :" + panjang1)




let Angka = 99
let AngkaB = Angka + 1
AngkaB = String(AngkaB)
const panjangubah = AngkaB.length
console.log("Nomor 2:")
console.log("Hasil setelah +1 :" + AngkaB + " Panjang String:" + AngkaB.length)



const Nomor3 = -1
console.log("Nomor 3:")
if(Nomor3 < 0){
    console.log("Negatif")
} else if(Nomor3 > 0 && Nomor3%2 === 0){
    console.log("Positif dan Genap")
} else if(Nomor3 > 0 && Nomor3%2 === 1){
    console.log("Positif dan Ganjil")
} else {
    console.log("Nol")
}

