// LOGIN SYSTEM

function login() {

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        document.getElementById(
            "loginPage"
        ).style.display = "none";

        document.getElementById(
            "dashboardPage"
        ).style.display = "block";

        alert(
            "Login Successful!"
        );

    } else {

        alert(
            "Invalid Username or Password"
        );

    }
}

// DATA STORAGE

let totalWorkers = 0;
let presentWorkers = 0;

// ADD WORKER

function addWorker() {

    let name =
        document.getElementById(
            "workerName"
        ).value;

    let id =
        document.getElementById(
            "workerId"
        ).value;

    let mobile =
        document.getElementById(
            "workerMobile"
        ).value;

    if (
        name === "" ||
        id === "" ||
        mobile === ""
    ) {

        alert(
            "Please fill all fields"
        );

        return;

    }

    let table =
        document.getElementById(
            "workerTable"
        );

    let row =
        table.insertRow();

    row.insertCell(0).innerHTML = id;
    row.insertCell(1).innerHTML = name;
    row.insertCell(2).innerHTML = mobile;

    totalWorkers++;

    // For demo:
    // Every registered worker is counted as present

    presentWorkers = totalWorkers;

    updateDashboard();

    document.getElementById(
        "workerName"
    ).value = "";

    document.getElementById(
        "workerId"
    ).value = "";

    document.getElementById(
        "workerMobile"
    ).value = "";

}

// UPDATE DASHBOARD

function updateDashboard() {

    document.getElementById(
        "workerCount"
    ).innerHTML =
        totalWorkers;

    document.getElementById(
        "presentCount"
    ).innerHTML =
        presentWorkers;

    document.getElementById(
        "reportWorkers"
    ).innerHTML =
        totalWorkers;

    // Productivity Formula

    let productivity = 0;

    if (
        totalWorkers > 0
    ) {

        productivity = Math.min(
            100,
            presentWorkers * 10
        );

    }

    document.getElementById(
        "efficiency"
    ).innerHTML =
        productivity + "%";

    document.getElementById(
        "reportProductivity"
    ).innerHTML =
        productivity + "%";

}

// OPTIONAL BACKEND ATTENDANCE SIMULATION

function loadAttendance() {

    let table =
        document.getElementById(
            "attendanceTable"
        );

    // Clear old rows except header

    while (
        table.rows.length > 1
    ) {

        table.deleteRow(1);

    }

    for (
        let i = 1;
        i <= presentWorkers;
        i++
    ) {

        let row =
            table.insertRow();

        row.insertCell(0).innerHTML =
            new Date().toLocaleTimeString();

        row.insertCell(1).innerHTML =
            "Present";

    }

}

// STARTUP

window.onload = function() {

    console.log(
        "CoffeeTrack Pro Loaded Successfully"
    );

    updateDashboard();

};
