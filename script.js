// typing effect

const text = [
"B.Tech CSE Student | AI Intern at Mantrini Edtech Services | Aspiring Full-Stack Developer | DSA & JAVA Programming"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

document.querySelector(".typing").textContent = letter;

if(letter.length === currentText.length){
count++;
index = 0;
setTimeout(type,2000);
}
else{
setTimeout(type,100);
}

}

type();


// particles background

particlesJS("particles-js",{

particles:{
number:{value:80},
size:{value:3},
move:{speed:2},
line_linked:{enable:true}
}

});


// 3D object

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75,1,0.1,1000);

const renderer = new THREE.WebGLRenderer({alpha:true});

renderer.setSize(400,400);

document.getElementById("canvas").appendChild(renderer.domElement);

const geometry = new THREE.TorusKnotGeometry(1,0.3,120,16);

const material = new THREE.MeshStandardMaterial({
color:0x22c55e,
wireframe:true
});

const mesh = new THREE.Mesh(geometry,material);

scene.add(mesh);

const light = new THREE.PointLight(0xffffff,1);

light.position.set(5,5,5);

scene.add(light);

camera.position.z = 4;

function animate(){

requestAnimationFrame(animate);

mesh.rotation.x += 0.01;
mesh.rotation.y += 0.01;

renderer.render(scene,camera);

}

animate();


// projects interaction

const projectCards = document.querySelectorAll(".project-trigger");
const projectPanels = document.querySelectorAll(".project-details");

if(projectCards.length && projectPanels.length){

function openProjectDetails(targetId){
const targetPanel = document.getElementById(targetId);

if(!targetPanel){
return;
}

projectPanels.forEach((panel)=>{
panel.hidden = panel.id !== targetId;
});

projectCards.forEach((card)=>{
const isActive = card.dataset.projectTarget === targetId;
card.setAttribute("aria-expanded",String(isActive));
});

targetPanel.scrollIntoView({
behavior:"smooth",
block:"start"
});
}

projectCards.forEach((card)=>{
card.addEventListener("click",()=>{
openProjectDetails(card.dataset.projectTarget);
});

card.addEventListener("keydown",(event)=>{
if(event.key === "Enter" || event.key === " "){
event.preventDefault();
openProjectDetails(card.dataset.projectTarget);
}
});
});

}