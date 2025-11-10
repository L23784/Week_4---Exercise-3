globalcount = 0;
console.log(globalcount)
function localscope(){
    localmessage = "I am created within the function scope"
    console.log(localmessage)
}
localscope();
let globalcounts = 57;
function modifyvaribales(){
    let localcounts = 5;
    globalcounts = globalcounts + 3
    localcounts = localcounts + 2
    console.log("Inside Function:");
    console.log(`global count: ${globalcounts}`)
    console.log(`local count: ${localcounts}`)
}
modifyvaribales();
console.log("Outside Function")
console.log(`global count: ${globalcounts}`)
function Student(firstName, lastName, age, grade) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.grade = grade;
    this.getFullName = function() {
        return this.firstName + " " + this.lastName;
    };
}
let student1 = new Student("Likho", "Cekeshe", 22, "A");
let student2 = new Student("Iris", "Cekeshe", 10, "B");
console.log(student1);
console.log(student2);
let person = {
    name: {
        firstname: "Likho",
        lastname: "Cekeshe"
    },
    age: 23,
    contact: {
        email: "likhonacekeshe@gmail.com",
        phone: ""
    },
    hobbies: ["reading", "swimming", "netball"]
};
console.log(person)