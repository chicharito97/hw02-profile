// პროფილის ბარათი ქმნის მოკლე ინფორმაციას სტუდენტზე, ანახლებს განვლილი ლექციების რაოდენობას.
const name= "მამუკა";
const city= "ბათუმი";
let age= 29;
let completedLecture= 2;
const isStudent= true;
completedLecture=completedLecture + 1;
console.log (`პროფილის ბარათი
    სახელი: ${name}
    ქალაქი: ${city}
    ასაკი: ${age}
    გავლილი ლექციები : ${completedLecture}
    სტუდენტი: ${isStudent}`);

console.log (typeof name);
console.log (typeof completedLecture);
console.log (typeof isStudent);