// Task 8(1)


let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 50000 },
    { id: 3, name: "John", salary: 75000 }
];

// 1. Salary above 40000
let highSalaryEmployees = employees.filter(function(employee) {
    return employee.salary > 40000;
});

console.log("Employees Above ₹40,000:");
console.log(highSalaryEmployees);

// 2. First employee above 60000
let firstEmployee = employees.find(function(employee) {
    return employee.salary > 60000;
});

console.log("First Employee Above ₹60,000:");
console.log(firstEmployee);

// 3. Total Salary Expense
let totalSalary = employees.reduce(function(total, employee) {
    return total + employee.salary;
}, 0);

console.log("Total Salary Expense: ₹" + totalSalary);

// 4. Employee Names
let employeeNames = employees.map(function(employee) {
    return employee.name;
});

console.log("Employee Names:");
console.log(employeeNames);


// Task 8(2)


let student = {
    name: "Rakul",
    age: 19,
    percentage: 75
};

function checkAdmission(student) {

    if (student.age >= 18 && student.percentage >= 60) {
        return "Admission Approved";
    }
    else {
        return "Admission Rejected";
    }

}

let result = checkAdmission(student);

console.log("Student Name : " + student.name);
console.log("Age : " + student.age);
console.log("Percentage : " + student.percentage);
console.log("Status : " + result);


// Task 8(3)


let cart = [
    { product: "Shoes", price: 2000, qty: 2 },
    { product: "Watch", price: 1500, qty: 1 },
    { product: "Bag", price: 1000, qty: 3 }
];

// Total Bill
let totalBill = cart.reduce(function(total, item) {
    return total + (item.price * item.qty);
}, 0);

// Most Expensive Product
let expensiveProduct = cart.reduce(function(max, item) {

    if (item.price > max.price) {
        return item;
    }

    return max;

});

// Product Names
let productNames = cart.map(function(item) {
    return item.product;
});

console.log("Total Bill: ₹" + totalBill);

console.log("Most Expensive Product:");
console.log(expensiveProduct);

console.log("Product Names:");
console.log(productNames);


// Task 8(4)


let signal = "yellow";
let fine;

switch(signal) {

    case "red":
        console.log("Traffic Signal: RED");
        console.log("Action: STOP");
        fine = 1000;
        break;

    case "yellow":
        console.log("Traffic Signal: YELLOW");
        console.log("Action: READY / WAIT");
        fine = 500;
        break;

    case "green":
        console.log("Traffic Signal: GREEN");
        console.log("Action: GO");
        fine = 0;
        break;

    default:
        console.log("Invalid Signal");
        fine = 0;
}

console.log("Fine Amount: ₹" + fine);


//Task 8(5)

let students = [
    { name: "A", mark: 95 },
    { name: "B", mark: 45 },
    { name: "C", mark: 80 },
    { name: "D", mark: 30 }
];

// Passed Students
let passedStudents = students.filter(function(student) {
    return student.mark >= 50;
});

// Failed Students
let failedStudents = students.filter(function(student) {
    return student.mark < 50;
});

// Grade List
let gradeList = students.map(function(student) {

    let grade;

    if (student.mark >= 90) {
        grade = "A";
    }
    else if (student.mark >= 75) {
        grade = "B";
    }
    else if (student.mark >= 50) {
        grade = "C";
    }
    else {
        grade = "Fail";
    }

    return {
        name: student.name,
        mark: student.mark,
        grade: grade
    };
});

console.log("Passed Students:");
console.log(passedStudents);

console.log("Failed Students:");
console.log(failedStudents);

console.log("Grade List:");
console.log(gradeList);


// Task 8(6)

function placeOrder(customerName, ...items) {

    console.log("Customer Name:", customerName);

    console.log("Ordered Items:");

    for(let item of items) {
        console.log(item);
    }

    console.log("Item Count:", items.length);
}

placeOrder(
    "Akshith",
    "Shoes",
    "Watch",
    "Bag"
);


// Task 8(7)


let balance = 10000;

// Deposit Function
function deposit(amount) {

    balance = balance + amount;

    return balance;
}

// Withdraw Function
function withdraw(amount) {

    balance = balance - amount;

    return balance;
}

// Check Balance Function
function checkBalance() {

    return balance;
}

// Transactions
console.log("Initial Balance: ₹" + checkBalance());

console.log("After Deposit: ₹" + deposit(2000));

console.log("After Withdrawal: ₹" + withdraw(3000));

console.log("Current Balance: ₹" + checkBalance());


// Task 8(8)

let bookedSeats = [1, 3, 6, 9];

let requestedSeat = 6;

let isBooked = false;

// Check availability
for(let seat of bookedSeats) {

    if(seat === requestedSeat) {
        isBooked = true;
        break;
    }

}

// Display result
if(isBooked) {
    console.log("Seat Already Booked");
}
else {
    console.log("Seat Available");
}

// Print all booked seats
console.log("Booked Seats:");

for(let seat of bookedSeats) {
    console.log(seat);
}


// Task 8(9)


let username = "RahulKumar";
let password = "abc123";
let email = "rahulgmail.com";

// Username Validation
if(username.includes(" ")) {
    console.log("Username should not contain spaces");
}
else {
    console.log("Valid Username");
}

// Password Validation
if(password.length >= 8) {
    console.log("Valid Password");
}
else {
    console.log("Password must be at least 8 characters");
}

// Email Validation
if(email.includes("@")) {
    console.log("Valid Email");
}
else {
    console.log("Invalid Email");
}

// Task 8(10)



fetch("https://fakestoreapi.com/products")

.then(function(response) {

    return response.json();

})

.then(function(products) {

    console.log("Product Titles:");

    products.forEach(function(product) {

        console.log(product.title);

    });

    let expensiveProducts = products.filter(function(product) {

        return product.price > 1000;

    });

    console.log("Products Above ₹1000:");
    console.log(expensiveProducts);

    console.log("Total Products:");
    console.log(products.length);

})

.catch(function(error) {

    console.log("Error:", error);

});


// Task 8(11)


// User enters DOB
let dob = prompt("Enter your DOB (YYYY-MM-DD)");

// Create Date Object
let birthDate = new Date(dob);

// Get Day
let day = birthDate.getDate();

// Get Month
let month = birthDate.getMonth() + 1;

// Get Year
let year = birthDate.getFullYear();

// Get Weekday Name
let weekdayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

let weekdayName = weekdayNames[birthDate.getDay()];

// Display Output
console.log("Day: " + day);
console.log("Month: " + month);
console.log("Year: " + year);
console.log("Weekday Name: " + weekdayName);


// Task 8(12)

let plan = prompt("Enter Plan (Mobile, Basic, Standard, Premium)");

let benefit =
    plan === "Mobile" ? "Watch on Mobile Only" :
    plan === "Basic" ? "Watch on 1 Device" :
    plan === "Standard" ? "Watch on 2 Devices with HD" :
    plan === "Premium" ? "Watch on 4 Devices with Ultra HD" :
    "Invalid Plan";

console.log("Plan:", plan);
console.log("Benefit:", benefit);


// Task 8(13)

let patients = [
    { id: 1, name: "vijay", status: "Critical" },
    { id: 2, name: "ajay", status: "Stable" },
    { id: 3, name: "prajay", status: "Critical" },
    { id: 4, name: "sanjay", status: "Stable" }
];

// Find Critical Patients
let criticalPatients = patients.filter(function(patient) {
    return patient.status === "Critical";
});

// Find Patient By ID
let patient = patients.find(function(patient) {
    return patient.id === 3;
});

// Count Total Patients
let totalPatients = patients.length;

console.log("Critical Patients:");
console.log(criticalPatients);

console.log("Patient By ID:");
console.log(patient);

console.log("Total Patients:");
console.log(totalPatients);


// Task 8(14)

// Inventory Arrays
let inventory1 = ["Mobile", "Laptop"];

let inventory2 = ["Headphone", "Smartwatch"];

// Merge Arrays
let mergedInventory = [...inventory1, ...inventory2];

console.log("Merged Inventory:");
console.log(mergedInventory);

// Product Object
let product = {
    name: "Laptop",
    price: 50000,
    stock: 10
};

// Destructuring
let { name, price, stock } = product;

console.log("Product Name:", name);
console.log("Price:", price);
console.log("Stock:", stock);

// Add New Products
let updatedInventory = [...mergedInventory, "Tablet", "Camera"];

console.log("Updated Inventory:");
console.log(updatedInventory);


// Task 8(15)


let group = ["vikram", "rajan", "varma"];

// Add Member
group.push("David");

// Remove Last Member
group.pop();

// Add Member at Beginning
group.unshift("Arun");

// Remove First Member
group.shift();

// Insert Member at Specific Position
group.splice(1, 0, "heins");

// Display Final Group List
console.log("Final Group List:");
console.log(group);


