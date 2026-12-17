//DOM Elements
const profileCard = document.querySelector("#profileCard");
const profileImage = document.querySelector("#profileImage");
const profileName = document.querySelector("#profileName");
const profileRole = document.querySelector("#profileRole");
const profileBio = document.querySelector("#profileBio");

const updateNameBtn = document.querySelector("#updateNameBtn");
const updateRoleBtn = document.querySelector("#updateRoleBtn");
const toggleStatusBtn = document.querySelector("#toggleStatusBtn");
const changeImageBtn = document.querySelector("#changeImageBtn");

//TASK 1: Update Name and Role
updateNameBtn.addEventListener("click", function () {
  const newName = prompt("Enter new name:");
  if (newName !== null && newName.trim() !== "") {
    profileName.textContent = newName.trim();
  }
});
updateRoleBtn.addEventListener("click", function () {
  const newRole = prompt("Enter new role:", profileRole.textContent);
  if (newRole !== null && newRole.trim() !== "") {
    profileRole.textContent = newRole.trim();
  }
});

//TASK 2: Toggle Active Status
toggleStatusBtn.addEventListener("click", function () {
  profileCard.classList.toggle("active-status");
});

//TASK 3: Change Profile Image
changeImageBtn.addEventListener("click", function () {
  const newImageUrl = prompt("Enter new image URL:", profileImage.src);
  if (newImageUrl !== null && newImageUrl.trim() !== "") {
    profileImage.src = newImageUrl.trim();
  }
});
