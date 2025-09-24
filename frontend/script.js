const apiUrl = "http://localhost:3000/students";
const cardsContainer = document.getElementById('studentCards');
const searchInput = document.getElementById('search');

function fetchStudents() {
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => displayCards(data));
}

function displayCards(students) {
    if (!cardsContainer) return;
    cardsContainer.innerHTML = '';
    students.forEach(student => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <div class="card-content">
                <h3>${student.name}</h3>
                <p><strong>Age:</strong> ${student.age}</p>
                <p><strong>Class:</strong> ${student.class}</p>
                <p><strong>Contact:</strong> ${student.contact}</p>
                <div class="actions">
                    <a href="update.html?id=${student.id}" title="Edit"><i class="fas fa-edit"></i></a>
                    <a href="#" onclick="deleteStudent(${student.id})" title="Delete"><i class="fas fa-trash-alt"></i></a>
                </div>
            </div>
        `;
        cardsContainer.appendChild(card);
    });
}

function deleteStudent(id) {
    if (confirm('Are you sure?')) {
        fetch(`${apiUrl}/${id}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(() => fetchStudents());
    }
}

// Live search
if (searchInput) {
    searchInput.addEventListener('input', () => {
        fetch(apiUrl)
            .then(res => res.json())
            .then(data => {
                const filtered = data.filter(s => s.name.toLowerCase().includes(searchInput.value.toLowerCase()));
                displayCards(filtered);
            });
    });
}

fetchStudents();
