var Person = /** @class */ (function () {
    function Person(fName, lName, sNumber) {
        console.log("contructor is called");
        console.log(this);
        this.fName = fName;
        console.log(this);
        this.lName = lName;
        console.log(this);
        this.sNumber = sNumber;
        console.log(this);
    }
    return Person;
}());
var p = new Person("Mohit", "Sharma", 123);
