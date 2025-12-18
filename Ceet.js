const colleges = [
    {
        name: "RV College of Engineering",
        minRank: 1,
        maxRank: 2000,
        category: ["General", "OBC"],
        branches: ["CSE", "AI&ML", "ECE"]
    },
    {
        name: "BMS College of Engineering",
        minRank: 2001,
        maxRank: 5000,
        category: ["General", "OBC", "SC"],
        branches: ["ISE", "ECE", "CSE"]
    },
    {
        name: "MS Ramaiah Institute of Technology",
        minRank: 5001,
        maxRank: 10000,
        category: ["General", "OBC", "SC", "ST"],
        branches: ["CSD", "CSBS", "ECE"]
    },
    {
        name: "PES University",
        minRank: 10001,
        maxRank: 15000,
        category: ["General", "OBC"],
        branches: ["ISE", "CSD", "AI&ML"]
    },
    {
        name: "Dayananda Sagar College of Engineering",
        minRank: 15001,
        maxRank: 30000,
        category: ["General", "OBC", "SC", "ST"],
        branches: ["CSBS", "ECE", "ISE"]
    }
];

let loggedInUser = null;

function loginUser() {
    const regNo = document.getElementById("loginRegisterNumber").value.trim();
    if (regNo === "") {
        alert("Please enter Register Number");
        return;
    }

    loggedInUser = regNo;
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("recommendation").style.display = "block";

    recommendColleges();
}

function recommendColleges() {
    const rank = parseInt(prompt("Enter your Rank:"));
    const category = prompt("Enter Category (General, OBC, SC, ST):");

    if (isNaN(rank) || !category) {
        alert("Invalid input");
        return;
    }

    const result = colleges.filter(college =>
        rank >= college.minRank &&
        rank <= college.maxRank &&
        college.category.includes(category)
    );

    const list = document.getElementById("collegeList");
    list.innerHTML = "";

    if (result.length === 0) {
        list.innerHTML = "<p>No suitable colleges found.</p>";
        return;
    }

    result.forEach(college => {
        const div = document.createElement("div");
        div.innerHTML = `
            <strong>${college.name}</strong>
            <p>Available Branches: ${college.branches.join(", ")}</p>
        `;
        list.appendChild(div);
    });
}

function logout() {
    loggedInUser = null;
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("recommendation").style.display = "none";
}
