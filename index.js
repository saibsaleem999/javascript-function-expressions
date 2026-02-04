//function expression

function multipalGrade (fnc,count){
for (let i = 0; i < count; i++){
    fnc()
}
}
let greet = function(){
    console.log("Hi i am Saib.")
}

multipalGrade(greet,7)