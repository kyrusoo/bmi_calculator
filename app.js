const express = require("express");
const app = express();
const PORT = 3000;
const path = require('path');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('frontend'));

app.listen(PORT, ()=> {
    console.log("server zapustilsya localhost:3000");
});
app.get('/', (req, res) => {
    res.sendFile(
    path.join(__dirname, 'frontend', 'main.html')
    );
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    const bmi = weight / (height ** 2);
    let verdict;
    let color;
    if (bmi < 18.5) {
        verdict = "Underweight";
        color = "gray";
    } else if (bmi < 25) {
        verdict = "Normal weight";
        color = "green";
    } else if (bmi < 30) {
        verdict = "Overweight";
        color = "yellow";
    } else {
        verdict = "Obese";
        color = "red";
    }
    res.send(`<p style="background-color: ${color}">Weight: ${weight}, Height: ${height}. BMI is: ${bmi}. Verdict: ${verdict}</p>`);
});