// Data structure based on manual requirements [cite: 71, 80, 85, 93, 97, 101]
const enrollmentData = {
    "Undergraduate": {
        "College of Engineering and Architecture": [
            "BS Architecture", "BS Chemical Engineering", "BS Civil Engineering",
            "BS Computer Engineering", "BS Electrical Engineering", "BS Electronics Engineering",
            "BS Industrial Engineering", "BS Mechanical Engineering"
        ],
        "College of Computer Studies": [
            "BS Computer Science", "BS Data Science and Analytics",
            "BS Entertainment and Multimedia Computing", "BS Information Technology"
        ],
        "College of Business Education": [
            "BS Accountancy", "BS Accounting Information System", "BS Business Administration"
        ],
        "College of Arts": [
            "Bachelor of Arts in English Language", "Bachelor of Arts in Political Science"
        ]
    },
    "Graduate": {
        "Doctorate Degrees": [
            "Doctor in Information Technology",
            "Doctor of Engineering with Specialization in Computer Engineering",
            "Doctor of Philosophy in Computer Science"
        ],
        "Master's Degrees": [
            "Master in Information Systems", "Master in Information Technology",
            "Master in Logistics and Supply Chain Management",
            "Master of Engineering with Specialization in Civil Engineering",
            "Master of Engineering with Specialization in Computer Engineering",
            "Master of Engineering with Specialization in Electrical Engineering",
            "Master of Engineering with Specialization in Electronics Engineering",
            "Master of Engineering with Specialization in Industrial Engineering",
            "Master of Engineering with Specialization in Mechanical Engineering",
            "Master of Science in Computer Science"
        ]
    }
};

function updateDeptOptions() {
    const level = document.querySelector('input[name="level"]:checked').value;
    const deptDropdown = document.getElementById('deptDropdown');
    const programDropdown = document.getElementById('programDropdown');

    // Reset and enable Department
    deptDropdown.innerHTML = '<option value="">-- Select Department --</option>';
    deptDropdown.disabled = false;
    
    // Reset and disable Program
    programDropdown.innerHTML = '<option value="">-- Select Department First --</option>';
    programDropdown.disabled = true;

    // Populate Departments [cite: 134]
    const departments = Object.keys(enrollmentData[level]);
    departments.forEach(dept => {
        const option = document.createElement('option');
        option.value = dept;
        option.textContent = dept;
        deptDropdown.appendChild(option);
    });
}

function updateProgramOptions() {
    const level = document.querySelector('input[name="level"]:checked').value;
    const dept = document.getElementById('deptDropdown').value;
    const programDropdown = document.getElementById('programDropdown');

    if (!dept) {
        programDropdown.innerHTML = '<option value="">-- Select Department First --</option>';
        programDropdown.disabled = true;
        return;
    }

    // Reset and enable Program [cite: 135]
    programDropdown.innerHTML = '<option value="">-- Select Program --</option>';
    programDropdown.disabled = false;

    // Populate Programs [cite: 72, 107]
    const programs = enrollmentData[level][dept];
    programs.forEach(prog => {
        const option = document.createElement('option');
        option.value = prog;
        option.textContent = prog;
        programDropdown.appendChild(option);
    });
}
const btn = document.getElementById('sbmtBtn');

btn.addEventListener('click', function() {
    alert("Registration Successful!");
});