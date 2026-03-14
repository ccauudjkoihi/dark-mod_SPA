// spa
const home =document.getElementById('home');
const project =document.getElementById('project');

function homepage(){
    home.style.display = 'block';
     project.style.display = 'none';
}
function projectpage(){
    // you can change style with this line
    home.style.display = 'none'
    project.style.display = 'block' //block or flex if you want
}
homepage();
const btn = document.getElementById("btn");
const body = document.querySelector("body")


// dark mod
function Darkmod(){
    if (body.style.backgroundColor === 'black'){
        body.style.backgroundColor = 'white'
        body.style.color = 'black'
    }
    else{
        body.style.backgroundColor = 'black'
        body.style.color = 'white'
    }

}
