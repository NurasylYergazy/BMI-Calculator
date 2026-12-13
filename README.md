
# Assignment 1: BMI Calculator

**Student:** Nurassyl
**Group:** Yergazy
**Course:** WEB Technologies 2(Back End)

## 1. Objective

The objective of this assignment is to develop a BMI calculator using Node.js and Express, learn HTTP routing, handle user requests, and implement server-side validation.

## 2. Environment Setup

I installed Node.js, npm, and Git on Windows and verified their versions using the command prompt.

![Environment Setup](screenshots/01-installation.png)

## 3. Project Initialization

I created a Node.js project using `npm init -y` and installed Express using `npm install express`.

![Project Initialization](screenshots/02-project.png)

## 4. Express Server

I created an Express server that runs on port 3000.

The application uses two routes:

- GET / — displays the BMI calculator form.
- POST /calculate-bmi — processes user input and calculates BMI.

The express.urlencoded middleware parses submitted form data.

![Express Server](screenshots/03-server.png)

## 5. User Interface

I created an HTML form with weight and height input fields. CSS was used to create a responsive interface with styled buttons, input fields, and color-coded results.

![User Interface](screenshots/04-form.png)

## 6. BMI Calculation

The server calculates BMI using the following formula:

BMI = weight (kg) / height² (m)

### Underweight

Weight: 45 kg
Height: 1.75 m
BMI: 14.69

![Underweight](screenshots/05-underweight.png)

### Normal Weight

Weight: 70 kg
Height: 1.75 m
BMI: 22.86

![Normal Weight](screenshots/06-normal.png)

### Overweight

Weight: 85 kg
Height: 1.75 m
BMI: 27.76

![Overweight](screenshots/07-overweight.png)

### Obese

Weight: 100 kg
Height: 1.75 m
BMI: 32.65

![Obese](screenshots/08-obese.png)

## 7. Server-Side Validation

The server checks that weight and height are finite positive numbers.

Invalid input returns HTTP status 400 Bad Request.

I tested the validation using a POST request with a negative weight.

![Validation](screenshots/09-validation.png)

## 8. Technologies Used

- Node.js
- Express.js
- JavaScript
- HTML
- CSS
- Git and GitHub

## 9. How to Run

1. Clone the repository.
2. Open the project folder.
3. Run `npm install`.
4. Run `node server.js`.
5. Open http://localhost:3000.

## 10. Conclusion

During this assignment, I learned how to create an Express server, implement GET and POST routes, process form data, validate user input, and return dynamic HTML responses.

I successfully tested all four BMI categories and server-side validation.