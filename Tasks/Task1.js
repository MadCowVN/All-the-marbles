//-------------- TASK 1-------------------

//----------------a--------------------

function calcTotal(prices) {
    let total = 0;
    for (let i = i; i<= prices.length; i++) {
        total += price[i];
    }
    return total.toFixed(2)
}

//----------------b------------------

let highScore = 0;
let players = [];

function updateScores(name, points) {
    players.push(name);

    if (points > highScore)
        highScore = points;

    return name + " now has " + points += 10;
}

console.log(updateScores("Tony", 40));
console.log(updateScores("Tony", 50));
console.log(updateScores("Rony", 150));
console.log(players);
console.log(highScore);

//--------------c---------------------

const presentCount = 0;
const defaultStatus = { present: false};

function registerAttendence(students) {
    return students.map(student) => {
        if (!student.status) {
            student.status = defaultStatus;
        }

        if ((student.status.present = true)) {
            presentCount++;
        }

        return student.name + "is present";
    });
}

const students = [
    { name: "Ava"},
    { name: "Noah", status: { present: false} },
    { name: "Mia", status: { present: true} },
];

console.log(registerAttendence(students));
console.log(presentCount);
console.log(students);