// ambil variabel
const projectData = document.getElementById("projectData");
const projectList = document.getElementById("projectList");

// buat penyimpanan sementara
let projects = [];

//event submit form
projectData.addEventListener("submit", function (e) {
  e.preventDefault();

  let projectName = document.getElementById("projectName").value;
  let startDate = document.getElementById("startDate").value;
  let endDate = document.getElementById("endDate").value;
  let description = document.getElementById("description").value;

  const project = { projectName, startDate, endDate, description }

  projects.push(project);
  console.log(projects);

  renderProjects();
});

// render list project
function renderProjects(){
    projectList.innerHTML = " ";

    for (let i = 0; i < projects.length; i++){
        projectList.innerHTML += `
        <div class="card" w-100 mb-3">
          <!-- <img src="https://via.placeholder.com/600x400?text=No+Image" class="card-img-top" alt="project Image" /> -->
          <div class="card-body">
            <h5 class="card-title"> ${projects[i].projectName} </h5>
            <h6 class="card-subtitle mb-2 text-body-secondary">
              ${projects[i].startDate} - ${projects[i].endDate}
            </h6>
            <p class="card-text">
              ${projects[i].description}
            </p>
            <div class="d-flex gap-2">
              <a href="#" class="btn btn-primary">Edit</a>
              <a href="#" class="btn btn-danger">Delete</a>
            </div>
          </div>
        </div>
        `
    }
}
