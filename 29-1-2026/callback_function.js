function display(name,callMe){
    console.log('Hello' + " "+ name);
    callMe();
}
function callMe(){
    console.log("I am callback function");    
}
display('Rohan',callMe);
