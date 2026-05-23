const pantalla = document.querySelector("#pantalla");
const botones = document.querySelectorAll("button");

botones.forEach((item) => {
item.onclick=()=> {
 
     if(item.id =="limpiar"){
        pantalla.innerText = "";

     }else if (item.id == "borrar"){
       let texto = pantalla.innerText.toString();
       pantalla.innerText = texto.substr(0,texto.length-1)

     }else if (pantalla.innerText != "" && item.id == "igual"){
        pantalla.innerText = eval(pantalla.innerText);

     }else if (pantalla.innerText == "" && item.id == "igual"){
            pantalla.innerText = "sin valor";
            setTimeout(() => (pantalla.innerText=""),2000)
     }else{
        pantalla.innerText = pantalla.innerText + item.id;

     }

     };
});

const btntoggle = document.querySelector(".tema-toggler");
const calculadora = document.querySelector(".calculadora");

btntoggle.onclick=()=>{
    // al darle click cambia el tema dark y el boton se queda activo
    calculadora.classList.toggle("dark")
    btntoggle.classList.toggle("active")
}