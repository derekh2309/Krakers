saludar=function(){
    let valorCaja1=document.getElementById("txtNombre");
    let caja1=valorCaja1.value;
    let valorCaja2=document.getElementById("txtApeliido");
    let caja2=valorCaja2.value;
    let saludo=generarSaludo(caja1,caja2);
    console.log(saludo);
    document.getElementById("saludo").innerText = saludo
}