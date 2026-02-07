let currencyConverter = document.getElementById('Convert').onclick = function (){
    let temp = parseFloat(document.getElementById('temp').value);
    let unit = (document.getElementById('unit').value);

    let convertedTemp =
        unit === 'C' ?
            (temp * 9 / 5) + 32 :
            (unit === 'F') ?
                (temp - 32) * 5 / 9 : (temp - 273);
    document.getElementById('converted').textContent = convertedTemp.toFixed(2);
};