# BMI Calculator
### Node.js and Express Web Application

## 1. Project Overview

The BMI Calculator is a web application developed using Node.js and Express.js. Its purpose is to calculate a user's Body Mass Index (BMI) based on their weight and height.

The application provides a simple and responsive interface where users can enter their measurements and receive their calculated BMI, along with a corresponding weight category.

## 2. Project Objectives

The main objectives of this project are:

- Understand the fundamentals of Node.js and Express.js.
- Create a web server using Express.
- Handle HTTP GET and POST requests.
- Process form data on the server side.
- Implement input validation.
- Calculate BMI using a mathematical formula.
- Develop a responsive frontend using HTML and CSS.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and server management |
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | BMI calculation and backend logic |
| Git & GitHub | Version control and project hosting |

## 4. Project Structure

```text
BMI-Calculator/
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
│
├── views/
│   └── index.html
│
└── public/
    └── style.css
```

**File descriptions:**

- `server.js` – Main application file containing the Express server, routes, validation, and BMI calculation.
- `views/index.html` – Homepage containing the BMI input form.
- `public/style.css` – Stylesheet responsible for the application's visual appearance and responsive layout.
- `package.json` – Contains project information and dependencies.
- `.gitignore` – Prevents unnecessary files, such as `node_modules`, from being uploaded to GitHub.

## 5. BMI Calculation

The application uses the following mathematical formula:

**BMI = Weight (kg) / Height² (m)**

For example:

- Weight: 70 kg
- Height: 1.75 m

BMI = 70 / (1.75 × 1.75) = 22.86

### BMI Categories

| BMI Range | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 – 24.9 | Normal weight |
| 25 – 29.9 | Overweight |
| 30 and above | Obese |

## 6. Application Functionality

The application consists of two main pages.

### 6.1 Calculator Page

The homepage allows users to:
- Enter their weight in kilograms.
- Enter their height in meters.
- Submit their measurements using the calculation button.
- View the standard BMI categories.

### 6.2 Results Page

After submitting the form, the server:
1. Receives the submitted weight and height.
2. Checks whether both values have been provided.
3. Converts the values into numbers.
4. Validates that both values are finite and positive.
5. Calculates the BMI.
6. Determines the corresponding BMI category.
7. Displays the result with a color-coded category, BMI scale, and explanatory information.

## 7. Server and Routing

The application uses Express.js to manage HTTP requests.

| Method | Route | Description |
|---|---|---|
| GET | `/` | Displays the calculator homepage |
| POST | `/calculate-bmi` | Processes user input and calculates BMI |

The application uses `express.urlencoded({ extended: true })` middleware to process form submissions.

It also uses `express.static()` to serve the CSS stylesheet from the public directory.

## 8. Input Validation

To prevent incorrect calculations, the application performs server-side validation.

It checks that:
- Both weight and height are provided.
- Neither input is empty.
- Both values are valid finite numbers.
- Neither value is zero or negative.

If the submitted information is invalid, the server returns an appropriate error message instead of performing the calculation.

## 9. Design and User Interface

The application uses a modern interface designed with CSS3.

Main design features include:
- Responsive layout for different screen sizes.
- Gradient background.
- White calculator and result cards.
- Styled input fields and buttons.
- Color-coded BMI categories.
- Animated card appearance.
- BMI range visualization on the results page.

## 10. Installation and Execution

### Requirements
- Node.js
- npm
- A web browser

### Installation

1. Clone the repository:

```bash
git clone https://github.com/AmantayBeksultan04/BMI-Calculator.git
```

2. Navigate to the project directory:

```bash
cd BMI-Calculator
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. Open the following address in your browser:

```text
http://localhost:3000
```

## 11. Testing

The application can be tested using the following cases:

| Test Case | Input | Expected Result |
|---|---|---|
| Normal BMI | 70 kg, 1.75 m | BMI: 22.86 – Normal |
| Underweight | 45 kg, 1.75 m | Underweight |
| Overweight | 85 kg, 1.75 m | Overweight |
| Obese | 100 kg, 1.75 m | Obese |
| Empty input | Missing weight or height | Validation error |
| Invalid input | Zero or negative values | Validation error |

## 12. Conclusion

The BMI Calculator project demonstrates the practical application of Node.js and Express.js in web development.

Through this assignment, the main concepts of server creation, HTTP routing, middleware, form processing, input validation, and dynamic HTML generation were implemented.

The project also provided practical experience in frontend development, backend programming, and using GitHub for version control.

## 13. Author Information

- **Student Name:** Beksultan Amantay
- **Group:** SE-2508
- **Project:** BMI Calculator
- **Course:** Web-Technologies (Backend)
- **Year:** 2026

## 14. Screenshots



### Calculator Homepage

![BMI Calculator Homepage](screenshots/homepage.png)

### BMI Results Page

![BMI Calculator Results](screenshots/results.png)

---

**Repository:** https://github.com/AmantayBeksultan04/BMI-Calculator