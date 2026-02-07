const unitConverter ={
    mtof: function(meters) {
        return meters*3.28084
    }, 
    ftom: function(feet){
        return feet/3.28084
    }, 
    kgtolb: function(kg){
        return kg * 2.20462
    }, 
    ctoF: function(celsius){
        return (celsius*9/5) +32
    }
}; 

document.getElementById('convert').onclick = ()=> {

    let inputValue = parseFloat(document.getElementById('val').value);
    if(inputValue != NaN){
let conversionType = document.getElementById('conversionType').value;

    let convertedValue = (conversionType === 'mtof')? (unitConverter.mtof(inputValue)): (conversionType === 'ftom')? (unitConverter.ftom(inputValue)): (conversionType === 'kgtolb')?(unitConverter.kgtolb(inputValue)):(unitConverter.ctoF(inputValue));

    document.getElementById('ConvertedValue').textContent = convertedValue.toFixed(2); 
    }else{
        alert("Please enter a valid number")
    }
                                                 
};