let suhuC = -90;
let rumusRFK = {
    reamur:4/5*suhuC,
    fahrenheit :(9/5*suhuC)+32,
    kelvin:suhuC+273}

if (suhuC <= 0) {
    console.log("Keadaan beku! kalibrasi suhu dengan Kelvin : "+ rumusRFK.kelvin)
}else if(suhuC > 0 && suhuC < 20){
    console.log("Keadaan dingin! kalibrasi suhu dengan fahrenheit : "+rumusRFK.fahrenheit)
}else if(suhuC >=20 && suhuC <30){
    console.log("Keadaan hangat kalibrasi ke reamur : "+rumusRFK.reamur)
}
 else {
    console.log("Keadaan panas tetap gunakan celcius : "+suhuC)
}

