function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let branch = document.getElementById("branch").value;

    if (name === "" || roll === "" || branch === "") {
        alert("Please enter all details");
        return;
    }

    let table = document.getElementById("studentsList");

    let row = table.insertRow();

    row.insertCell(0).textContent = name;
    row.insertCell(1).textContent = roll;
    row.insertCell(2).textContent = branch;

    alert("Student Added Successfully!");

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("branch").value = "";
}
