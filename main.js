function calcBMI() {
    const genderEl = document.querySelector('input[name ="gender"]:checked');
    const heightM = parseFloat(document.querySelector("#heightM").value);
    const heightCm = parseFloat(document.querySelector("#heightCm").value);
    // const heightCm = document.querySelector("#heightCm").value;
    const weight = document.querySelector("#weight").value;
    const age = document.querySelector("#age").value;
    const gender = genderEl.value;

    if(!heightM||!heightCm||!weight||!age||!genderEl) {
        alert("please fill all the below feilds!");
        return;
    }

    const totalHeight = heightM + heightCm/100;
    const bmi = (weight / (totalHeight*totalHeight)).toFixed(1);

    let interpretation ="";

    if(bmi < 18.5) {
        interpretation= "Underweight";
    } else if(bmi>= 18.5 && bmi < 25){
       interpretation= "Normal weight"; 
    } else if (bmi >= 25 && bmi< 30){
        interpretation =" Overweight";
    } else interpretation = " Obese";

    if(interpretation === "Normal weight") {
        if(age < 30 && gender==="male") {
            interpretation += "— in great shape!";
        } else if (age < 30 && gender === "female") {
            interpretation += "— healthy range!";
        } else if (age >= 30 && age < 60) {
            interpretation += "— maintain your health.";
        } else {
            interpretation += ' — keep active for better health.';
        }
    } else if (interpretation === 'Overweight') {
        if (gender === 'male') interpretation += ' — consider exercise and diet.';
        else interpretation += ' — consider balanced nutrition and activity.';
    } 
    else if (interpretation === 'Underweight') {
        interpretation += ' — ensure proper nutrition for your age and gender.';
    } 
    else if (interpretation === 'Obese') {
        interpretation += ' — consult a healthcare professional.';
    }

    const outputCol = document.querySelector(".col.output");
    outputCol.style.display ="flex";


    document.getElementById("bmiValue").textContent = bmi;
    document.getElementById("bmiInterpretation").textContent = interpretation;
}
