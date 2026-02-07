let colorPara = document.getElementById('col');
colorPara.textContent = "#FFFFFF";

let RandomColorGenerator = document.getElementById('generate').onclick = function (){
  let randColor = '#'+ Math.floor(Math.random()*16777215).toString();
    colorPara.textContent = randColor;
    document.body.style.backgroundColor = randColor;
};