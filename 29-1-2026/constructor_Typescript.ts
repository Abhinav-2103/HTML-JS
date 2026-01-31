class Person 
{
  fName:string;
  lName:string;
  sNumber:number;
  
  constructor(fName:string, lName:string, sNumber:number) {
    console.log("contructor is called")
    console.log(this)
    this.fName=fName;
    console.log(this)
    this.lName=lName;
    console.log(this)
this.sNumber=sNumber
console.log(this);
  }
}
 
let p= new Person("Mohit","Sharma",123)