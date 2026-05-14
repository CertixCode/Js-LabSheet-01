function firstQuestion() {
    let totalBill;

    totalBill = parseFloat(prompt("Enter the total bill amount: "));

    if (totalBill > 1000) {
        let discount = totalBill * 0.10;
        let finalAmount = totalBill - discount;
        alert("Total bill is Rs. " + totalBill + ". Discount applied: Rs. " + discount + ". Final amount to pay: Rs. " + finalAmount);
    } else {
        alert("Total bill is Rs. " + totalBill + ". No discount applied.");
    }
}

function secondQuestion() {
    let marks = parseFloat(prompt("Enter your marks: "));
    let result = (marks >= 50) ? "Pass" : "Fail";
    alert("Your result is: " + result);
}

function thirdQuestion() {

    let color = prompt("Enter a color (Red, Yellow, Green): ");
    switch (color) {
        case "Red":
            alert("Stop");
            break;
        case "Yellow":
            alert("Ready");
            break;
        case "Green":
            alert("Go");
            break;
        default:
            alert("Invalid color entered.");
    }
}

function fourthQuestion() {

    let dataUsage = parseFloat(prompt("Enter your mobile data usage in GB: "));
    if (dataUsage > 10) {
        alert("Limit Exceeded");
    } else {
        alert("Data usage is within the limit.");
    }
}

function fifthQuestion() {

    let units = parseFloat(prompt("Enter the number of electricity units consumed: "));
    let billAmount;
    if (units <= 50) {
        billAmount = units * 2;
    } else {
        billAmount = (50 * 2) + ((units - 50) * 3);
    }
    alert("Your electricity bill amount is: Rs. " + billAmount);
}

function sixthQuestion() {
    let balance = parseFloat(prompt("Enter your account balance: "));
    let withdrawalAmount = parseFloat(prompt("Enter the amount you want to withdraw: "));
    if (balance >= withdrawalAmount) {
        alert("Transaction successful. Remaining balance: Rs. " + (balance - withdrawalAmount));
    } else {
        alert("Insufficient Balance");
    }
}

function seventhQuestion() {
    let age = parseInt(prompt("Enter your age: "));
    if (age < 12) {
        alert("You are eligible for a Child ticket.");
    } else if (age >= 12 && age <= 60) {
        alert("You are eligible for a Normal ticket.");
    } else {
        alert("You are eligible for a Senior discount.");
    }
}

function eightthQuestion() {
    let age = parseInt(prompt("Enter your age: "));
    let eligibility = (age >= 18) ? "Eligible to drive" : "Not Eligible";
    alert(eligibility);
}

function ninthQuestion() {
    let orderTotal = parseFloat(prompt("Enter your order total: "));
    let shippingFee = (orderTotal >= 5000) ? 0 : 250;
    alert("Your shipping fee is: Rs. " + shippingFee);
}

function tenthQuestion() {
    let temperature = parseFloat(prompt("Enter the temperature in Celsius: "));
    let weather;
    if (temperature > 30) {
        weather = "Hot";
    } else if (temperature >= 20 && temperature <= 30) {
        weather = "Normal";
    } else {
        weather = "Cold";
    }
    alert("The weather is: " + weather);
}

function eleventhQuestion() {
    let username = prompt("Enter your username: ");
    let password = prompt("Enter your password: ");
    let loginStatus = (username === "admin" && password === "password123") ? "Login Success" : "Login Failed";
    alert(loginStatus);
}

function twelfthQuestion() {
    let gpa = parseFloat(prompt("Enter your GPA: "));
    let classification;
    if (gpa >= 3.7) {
        classification = "First Class";
    } else if (gpa >= 3.0 && gpa < 3.7) {
        classification = "Second Upper";
    } else if (gpa >= 2.0 && gpa < 3.0) {
        classification = "Second Lower";
    } else {
        classification = "Fail";
    }
    alert("Your GPA classification is: " + classification);
}

function thirteenthQuestion() {
    let score = parseFloat(prompt("Enter your exam score: "));
    let grade;
    if (score >= 90) {
        grade = "A";
    } else if (score >= 75) {
        grade = "B";
    } else if (score >= 60) {
        grade = "C";
    } else if (score >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }
    let retestEligibility = (score >= 45 && score < 50) ? "Eligible for re-test" : "Not eligible for re-test";
    alert("Your grade is: " + grade + ". " + retestEligibility);
}

function fourteenthQuestion() {
    let isVIP = confirm("Are you a VIP customer?");
    let discount = isVIP ? 0.20 : 0;
    alert("Your discount is: " + (discount * 100) + "%");
}

function fifteenthQuestion() {
    let num1 = parseFloat(prompt("Enter the first number: "));
    let num2 = parseFloat(prompt("Enter the second number: "));
    let operator = prompt("Enter an operator (+, -, *, /): ");
    let result;
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                alert("Invalid input: Division by zero is not allowed.");
                return;
            }
            result = num1 / num2;
            break;
        default:
            alert("Invalid operator entered.");
            return;
    }
    alert("The result is: " + result);
}

function sixteenthQuestion() {
    let stock = parseInt(prompt("Enter the number of units in stock: "));
    let stockStatus = (stock > 0) ? ((stock < 10) ? "Low Stock" : "In Stock") : "Out of Stock";
    let notifyButton = (stock === 0) ? "Show Notify Me button" : "Hide Notify Me button";
    alert("Stock status: " + stockStatus + ". " + notifyButton);
}

function seventeenthQuestion() {
    let number = parseFloat(prompt("Enter a number: "));
    let sign = (number > 0) ? "Positive" : (number < 0) ? "Negative" : "Zero";
    let parity = (number % 2 === 0) ? "Even" : "Odd";
    alert("The number is: " + sign + " and " + parity);
}

function eighteenthQuestion() {
    let num1 = parseFloat(prompt("Enter the first number: "));
    let num2 = parseFloat(prompt("Enter the second number: "));
    let num3 = parseFloat(prompt("Enter the third number: "));
    let max = (num1 > num2) ? ((num1 > num3) ? num1 : num3) : ((num2 > num3) ? num2 : num3);
    alert("The maximum of the three numbers is: " + max);
}

function nineteenthQuestion() {
    let arr = [4, 7, 9, -2, 5, 6];
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            break;
        }
        result.push(arr[i]);
    }
    alert("Elements before the first negative number: " + result.join(", "));
}

function twentiethQuestion() {
    let arr = [10, 15, 20, 25, 30];
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            continue;
        }
        result.push(arr[i]);
    }
    alert("Odd numbers: " + result.join(", "));
}

function twentyfirstQuestion() {
    let arr = [10, 20, 45, 60, 70];
    let firstGreaterThan50 = null;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 50) {
            firstGreaterThan50 = arr[i];
            break;
        }
    }
    if (firstGreaterThan50 !== null) {
        alert("The first number greater than 50 is: " + firstGreaterThan50);
    } else {
        alert("No number greater than 50 found.");
    }
}

function twentysecondQuestion() {
    let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 3 === 0) {
            continue;
        }
        result.push(arr[i]);
    }
    alert("Numbers not divisible by 3: " + result.join(", "));
}

