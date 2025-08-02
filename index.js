// =========================================================
// Custom Message Box Implementation (Replaces alert/confirm)
// =========================================================
const messageOverlay = document.getElementById('messageOverlay');
const messageContent = document.getElementById('messageContent');
const messageOkButton = document.getElementById('messageOkButton');

/**
 * Displays a custom message box with the given message.
 * @param {string} message - The message to display.
 * @returns {Promise<void>} A promise that resolves when the user clicks OK.
 */
function showMessage(message) {
    return new Promise(resolve => {
        messageContent.textContent = message;
        messageOverlay.classList.add('show');

        const handleOkClick = () => {
            messageOverlay.classList.remove('show');
            messageOkButton.removeEventListener('click', handleOkClick);
            resolve();
        };

        messageOkButton.addEventListener('click', handleOkClick);
    });
}

// =========================================================
// Main Application Logic
// =========================================================

document.getElementById('startButton').addEventListener('click', startCoffeeAssistant);

async function startCoffeeAssistant() {
    // Part 1: Login & Access Control
    let username = prompt("Enter username (admin or user):");
    let password = prompt("Enter password (1234):");

    const validUsernames = ["admin", "user"];
    const correctPassword = "1234";

    let userRole = "";
    let securityLevel = "";

    if (validUsernames.includes(username) && password === correctPassword) {
        userRole = username;
        securityLevel = (userRole === "admin") ? "high" : "low";
        await showMessage(`Login successful! Welcome, ${userRole}. Your security level is ${securityLevel}.`);
    } else {
        await showMessage("Invalid credentials. Access denied. Program will stop.");
        return; // Stop program execution
    }

    // Part 2: Coffee Shop Order Calculator
    let userName = prompt("What is your name?");
    let userAge = parseInt(prompt("What is your age?"));

    let coffeeType;
    let validCoffeeTypes = ["espresso", "latte", "cappuccino"];
    while (true) {
        coffeeType = prompt("What type of coffee would you like? (espresso, latte, cappuccino)").toLowerCase();
        if (validCoffeeTypes.includes(coffeeType)) {
            break;
        }
        await showMessage("Invalid coffee type. Please choose from espresso, latte, or cappuccino.");
    }

    let quantity;
    while (true) {
        quantity = parseInt(prompt(`How many cups of ${coffeeType} would you like?`));
        if (!isNaN(quantity) && quantity > 0) {
            break;
        }
        await showMessage("Invalid quantity. Please enter a positive number.");
    }

    const prices = {
        "espresso": 2.50,
        "latte": 3.50,
        "cappuccino": 4.00
    };

    let originalTotal = prices[coffeeType] * quantity;
    let discount = 0;

    if (userAge < 18 || userAge > 60) {
        discount = originalTotal * 0.10; // 10% discount
    }

    let finalTotal = originalTotal - discount;

    // Part 3: Bill Splitter with Tip
    let numPeople;
    while (true) {
        numPeople = parseInt(prompt("How many people are splitting the bill? (1, 2, or 3)"));
        if (!isNaN(numPeople) && numPeople >= 1 && numPeople <= 3) {
            break;
        }
        await showMessage("Invalid number of people. Please enter 1, 2, or 3.");
    }

    let tipPercentage;
    let validTipPercentages = [0, 5, 10, 15];
    while (true) {
        tipPercentage = parseInt(prompt("What tip percentage would you like to add? (0, 5, 10, or 15)"));
        if (!isNaN(tipPercentage) && validTipPercentages.includes(tipPercentage)) {
            break;
        }
        await showMessage("Invalid tip percentage. Please enter 0, 5, 10, or 15.");
    }

    let tipAmount = finalTotal * (tipPercentage / 100);
    let totalWithTip = finalTotal + tipAmount;
    let amountPerPerson = totalWithTip / numPeople;

    // Display Results
    let outputMessage = `Hello ${userName}!\n\n`;
    outputMessage += `You ordered ${quantity} ${coffeeType}(s).\n\n`;
    outputMessage += `Original total: $${originalTotal.toFixed(2)}\n`;
    outputMessage += `Discount: $${discount.toFixed(2)}\n`;
    outputMessage += `Tip: $${tipAmount.toFixed(2)}\n`;
    outputMessage += `Total with Tip: $${totalWithTip.toFixed(2)}\n`;
    outputMessage += `Split between ${numPeople} people: $${amountPerPerson.toFixed(2)} each`;

    await showMessage(outputMessage);
}
