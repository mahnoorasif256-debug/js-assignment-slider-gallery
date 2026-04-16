let images = [
"https://www.azureofficial.pk/cdn/shop/files/Mocha-Heritage-8.webp?v=1764237885",
"https://www.azureofficial.pk/cdn/shop/files/Mocha-Heritage-2.webp?v=1764237885",
"https://www.azureofficial.pk/cdn/shop/files/Mocha-Heritage-1.webp?v=1764237885",
"https://www.azureofficial.pk/cdn/shop/files/Mocha-Heritage-10.webp?v=1764237885"

]


let currentindex = 0;

function next(){
   if(currentindex === images.length-1){
currentindex = 0;
}else{
  currentindex++;  
}
let image = document.getElementById('img')
image.src = images[currentindex]
}


function prev(){
   if(currentindex === 0){
 currentindex = images.length - 1;
}else{
  currentindex--;  
}
let image = document.getElementById('img')
image.src = images[currentindex]
}


function one(){

    let image = document.getElementById('img')
    image.src = images[0]
}


function two(){

    let image = document.getElementById('img')
    image.src = images[1]
}


function three(){

    let image = document.getElementById('img')
    image.src = images[2]
}


function four(){

    let image = document.getElementById('img')
    image.src = images[3]
}