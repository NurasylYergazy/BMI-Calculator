
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    
    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <link rel="stylesheet" href="/style.css">
            <div class="container">
                <h1>Invalid input</h1>
                <p>Please enter positive numbers.</p>
                <a href="/">Try again</a>
            </div>
        `);
    }

     const bmi = weight / (height * height);

    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'blue';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = 'orange';
    } else {
        category = 'Obese';
        color = 'red';
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>
                <div class="result" style="color: ${color}">
                    ${bmi.toFixed(2)}
                </div>
                <h2 style="color: ${color}">
                    ${category}
                </h2>
                <p>Weight: ${weight} kg</p>
                <p>Height: ${height} m</p>
                <a href="/">Calculate again</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
