console.log("Hi its from hasham");

document.getElementById("name").innerText = "Hi its from hasham";
document.getElementById('changeText').onclick = function () {
    document.getElementById("name").innerText = "ha";
    document.getElementById("name").style.color = "green";
    document.getElementById("name").style.backgroundColor = "blue";
};

let counter = "hasham";
console.log(counter);