
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Homepage route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// BMI Calculator route
app.post('/calculate-bmi', (req, res) => {

    // Check if inputs are provided
    if (
        req.body.weight === undefined ||
        req.body.weight.trim() === '' ||
        req.body.height === undefined ||
        req.body.height.trim() === ''
    ) {
        return res.status(400).send('Please enter both weight and height.');
    }

    // Convert input values into numbers
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    console.log("Received weight:", req.body.weight);
    console.log("Received height:", req.body.height);

    console.log("Converted weight:", weight);
    console.log("Converted height:", height);

    // Validate input values
    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send('Please enter valid positive numbers.');
    }

    // Calculate BMI
    const bmi = weight / (height * height);

    console.log("Calculated BMI:", bmi);
   
    const roundedBMI = bmi.toFixed(2);

    // Determine BMI category
    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3B82F6';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = '#16A34A';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#EAB308';
    } else {
        category = 'Obese';
        color = '#DC2626';
    }

    
    
    
    res.send(`
     <!DOCTYPE html>
     <html lang="en">
     <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your BMI Results</title>

        <link rel="stylesheet" href="/style.css">
    </head>

    <body>

        <main class="page-container">

            <section class="result-card">

                <div class="top-label">
                    <span class="status-dot"></span>
                    YOUR HEALTH REPORT
                </div>

                <h1>Your BMI Results</h1>

                <p class="result-description">
                    Here is your calculated Body Mass Index.
                </p>

                <div class="result-score">
                    <span class="score-label">YOUR BMI SCORE</span>

                    <div class="bmi-value" style="color: ${color};">
                        ${roundedBMI}
                    </div>

                    <span class="result-badge" style="
                        color: ${color};
                        background-color: ${color}18;
                    ">
                        ${category}
                    </span>
                </div>

                <div class="bmi-scale-section">

                    <h3>BMI Range</h3>

                    <div class="bmi-scale">
                        <div class="scale-segment scale-underweight"></div>
                        <div class="scale-segment scale-normal"></div>
                        <div class="scale-segment scale-overweight"></div>
                        <div class="scale-segment scale-obese"></div>

                        <div class="scale-marker" style="
                            left: ${Math.min(Math.max((bmi / 40) * 100, 0), 100)}%;
                        "></div>
                    </div>

                    <div class="scale-labels">
                        <span>0</span>
                        <span>18.5</span>
                        <span>25</span>
                        <span>30</span>
                        <span>40+</span>
                    </div>

                </div>

                <div class="result-information">
                    <h3>What does this mean?</h3>

                    <p>
                        ${bmi < 18.5
                            ? 'Your BMI is below the standard healthy range. Consider discussing your nutritional needs with a healthcare professional.'
                            : bmi < 25
                            ? 'Your BMI falls within the standard healthy range. Maintaining balanced nutrition and regular physical activity can support your wellbeing.'
                            : bmi < 30
                            ? 'Your BMI is above the standard healthy range. Consider discussing your health and lifestyle goals with a healthcare professional.'
                            : 'Your BMI is in the obesity range. Consider speaking with a healthcare professional for personalized guidance.'
                        }
                    </p>
                </div>

                <a href="/" class="back-button">
                    ← Calculate Again
                </a>

                <p class="result-disclaimer">
                    BMI is a screening measure, not a medical diagnosis.
                </p>

            </section>

        </main>

    </body>
    </html>
`);




});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
