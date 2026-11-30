// Original portfolio projects array
const projects = [
    {
        id: 1,
        name: "Personal Portfolio Website",
        category: "Web Development",
        technologies: ["HTML", "CSS", "JavaScript"],
        completed: true
    },
    {
        id: 2,
        name: "E-Commerce Website",
        category: "Web Development",
        technologies: ["HTML", "CSS", "JavaScript"],
        completed: true
    },
    {
        id: 3,
        name: "Weather Application",
        category: "JavaScript",
        technologies: ["HTML", "CSS", "JavaScript", "API"],
        completed: false
    },
    {
        id: 4,
        name: "Student Management System",
        category: "Programming",
        technologies: ["Java", "MySQL"],
        completed: true
    }
];

// Preserve the original array using the spread operator
const copiedProjects = [...projects];

// MAP: Create a new array containing project names
const projectNames = projects.map(project => project.name);

// FILTER: Get only completed projects
const completedProjects = projects.filter(project => project.completed);

// REDUCE: Calculate the total number of technologies used
const totalTechnologies = projects.reduce(
    (total, project) => total + project.technologies.length,
    0
);

// LOOP: Display all projects
function displayProjects(projectList, elementId) {
    const container = document.getElementById(elementId);

    for (const project of projectList) {
        const card = document.createElement("div");
        card.className = "project-card";

        card.innerHTML = `
            <h3>${project.name}</h3>
            <p><strong>Category:</strong> ${project.category}</p>
            <p><strong>Technologies:</strong> ${project.technologies.join(", ")}</p>
            <p><strong>Status:</strong> ${project.completed ? "Completed" : "In Progress"}</p>
        `;

        container.appendChild(card);
    }
}

// Display all projects and completed projects
displayProjects(projects, "allProjects");
displayProjects(completedProjects, "completedList");

// Display project names using map()
const namesList = document.getElementById("projectNames");

projectNames.forEach(name => {
    const item = document.createElement("li");
    item.textContent = name;
    namesList.appendChild(item);
});

// Display statistics
document.getElementById("totalProjects").textContent =
    `Total Projects: ${projects.length}`;

document.getElementById("completedProjects").textContent =
    `Completed Projects: ${completedProjects.length}`;

document.getElementById("totalTechnologies").textContent =
    `Total Technology Entries: ${totalTechnologies}`;

// Demonstrate the spread operator without changing the original array
const newProject = {
    id: 5,
    name: "Blog Website",
    category: "Web Development",
    technologies: ["HTML", "CSS"],
    completed: false
};

const updatedProjects = [...projects, newProject];

// Verify that the original array remains unchanged
console.log("Original Projects:", projects);
console.log("Copied Projects:", copiedProjects);
console.log("Updated Projects:", updatedProjects);
console.log("Original array preserved:", projects.length === copiedProjects.length);
