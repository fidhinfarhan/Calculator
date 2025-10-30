
const calculate = document.getElementById("display")
function buttonclicked(value) {

    calculate.value += value;
}
// function for clear button 
function clearNumber() {

    calculate.value = "";
}
// function for deleate button 
function deleteNumber() {

    calculate.value = calculate.value.slice(0, -1);

}
//function for eqal button 
function equalButton() {
    try {

        const calculateFunction = new Function('return ' + calculate.value);
        calculate.value = calculateFunction();

    } catch (error) {
        calculate.value = "Error";
    }
}
// function for calculate squre 
function calculateSquare() {


    const num = (calculate.value);
    calculate.value = num * num;

}
// function for calculate cube
function calculateCube() {

    const num = (calculate.value);
    calculate.value = num * num * num;


}