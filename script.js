//variable declaration
let name="Keerthi";
let age=20;
let isStudent=true;
age=19;
console.log(name);
console.log(age);
console.log(isStudent);
//conditional statements

if(age> 18){
    console.log("You are an Eligible,");
}else{
    console.log("You are not Eligible,");
}


//loop statments
//1.for loop
for(let i=1;i<10;i++){
    console.log(i)

}

//while loop statemnet
let i=1;
while(i<100){
    i*=2;
    console.log(i+",");

}

//DO-While statement 
let j=1;
do{
    j*=2;
    console.log(j+" ");
}while(j<100);

//functions statement
let a=10;
let b=20;
console.log(a+b)

//funcction model-2
function add(x,y){
    return a+b;
}
console.log(add(20,30))
console.log(add(10,3))

//function calls
function text(){ //function body
    console.log("hello KEERTHI");
}
text();//function call