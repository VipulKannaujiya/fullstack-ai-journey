// 1. If / Else Condition
const salaryAED = 15000;

if(salaryAED >= 10000){
    console.log(`Dubai Target Achieved : ${salaryAED} AED/month!`);
} else {
    console.log(`Keep leveling up! Current offer : ${salaryAED} AED/month.`);
}

// 2. For Loop (Java jaisa hi, bas `int` ki jagah `let`)
console.log("--- 5-Day Coding Streak ---");
for(let i = 1; i <= 5; i++){
    console.log(`Day ${i} : Practicing Full-Stack + AI`);
}

// Checking Number is Even Or Odd
for(let i=1; i<=10; i++){
    if(i % 2 === 0){
        console.log(`${i} is Even`);
    } else {
        console.log(`${i} is Odd`);
    }
}