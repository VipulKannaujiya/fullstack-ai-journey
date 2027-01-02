// 1. Normal Function

function welcomeMessage(name){
    return `Welcome, ${name}! Ready to code?`;
}

console.log(welcomeMessage("Vipul"));

// 2. Arrow Function (Modern Way - React/Node.js standard)
const calculateYearlyAED = (monthlyAED) => {
    return monthlyAED * 12;
};

const yearlySalary = calculateYearlyAED(20000);
console.log(`Yearly Dubai Target : ${yearlySalary} AED`);

// 3. One-Line Arrow Function (Short form)
const square = (num) => num * num;
console.log(`Square of 5: ${square(5)}`);

// My Mini Practice
const checkDubaiOffer = (salary) => {
    if(salary >= 10000){
        return `Accept! Good Dubai Offer.`;
    } else {
        return `Negotiate for higher salary.`;
    }
}
console.log(checkDubaiOffer(15000));
console.log(checkDubaiOffer(8000));