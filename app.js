
const memberNameInput = document.getElementById('memberName');
const planTypeSelect = document.getElementById('planType');
const addBtn = document.getElementById('addBtn');
const tableBody = document.getElementById('tableBody');

let members = JSON.parse(localStorage.getItem('gymMembers')) || []
function displayMembers() {
    tableBody.innerHTML = ""; 

    members.forEach(function(member, index) {
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${member.name}</td>
            <td>${member.plan}</td>
            <td><button class="delete-btn" data-index="${index}">Delete</button></td>
        `;
        tableBody.appendChild(newRow);
    });
}


function saveToLocalStorage() {
    localStorage.setItem('gymMembers', JSON.stringify(members));
}


addBtn.addEventListener('click', function() {
    const nameValue = memberNameInput.value.trim();
    const planValue = planTypeSelect.value;

    if (nameValue === "" || planValue === "") {
        alert("من فضلك ادخل اسم المشترك واختار نوع الباقة!");
        return;
    }

    
    const newMember = {
        name: nameValue,
        plan: planValue
    };

    members.push(newMember);


    saveToLocalStorage();
    displayMembers();

    
    memberNameInput.value = "";
    planTypeSelect.value = "";
});


tableBody.addEventListener('click', function(event) {
    if (event.target.classList.contains('delete-btn')) {
        const indexToDelete = event.target.getAttribute('data-index');
        members.splice(indexToDelete, 1);
        saveToLocalStorage();
        displayMembers();
    }
});


displayMembers();