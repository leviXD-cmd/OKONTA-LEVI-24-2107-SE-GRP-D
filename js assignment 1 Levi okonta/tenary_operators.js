//converting if..else operators to ternary
//normaL If.else
age = 10
if (age == 18){
    console.log("Can vote")
}else{
    console.log("Cannot Vote")
}

//tenarry operator shortcut of if..else
ages = 18
const votable = ages >= 18 ? "You can Vote" : "You cannot vote"
console.log(votable)

//another method
const votables = agel >= 18 ? console.log("You can vote") : console.log("You cant vote")
console.log(votables)