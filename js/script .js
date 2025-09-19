function soma(){
    let Somavr01 = document.getElementById("vrValor1").value;
    let Somavr02 = document.getElementById("vrValor2").value;
    let total = parseInt(Somavr01) + parseInt(Somavr02);
    document.getElementById("vrValor3").value = total;
}
function menos(){
    let Menovr01 = document.getElementById("menoValor1").value;
    let Menovr02 = document.getElementById("menoValor2").value;
    let total = parseInt(Menovr01) - parseInt(Menovr02);
    document.getElementById("menoValor3").value = total;
}
function multiplicacao(){
    let Somavr01 = document.getElementById("mulValor1").value;
    let Somavr02 = document.getElementById("mulValor2").value;
    let total = parseInt(Somavr01) * parseInt(Somavr02);
    document.getElementById("mulValor3").value = total;
}
function divisao(){
    let Divvr01 = document.getElementById("divValor1").value;
    let Divvr02 = document.getElementById("divValor2").value;
    let total = parseInt(Divvr01) / parseInt(Divvr02);
    document.getElementById("divValor3").value = total;
}