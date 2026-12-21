
function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let branch = document.getElementById("branch").value;

    if (name === "" || roll === "" || branch === "") {
        alert("Please enter all details");
        return;
    }

    alert("Student Added Successfully!");

    console.log(name, roll, branch);
}
