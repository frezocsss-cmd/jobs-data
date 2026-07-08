const api = "https://6a40a4101ff1d27becc0dc81.mockapi.io/contacts";
import axios from "https://cdn.jsdelivr.net/npm/axios@1.11.0/+esm";

const employeeList = document.querySelector("#employeeList");

const fullName = document.querySelector(".fullName");
const age = document.querySelector("#age");
const position = document.querySelector("#position");
const salary = document.querySelector("#salary");
const phone = document.querySelector("#phone");

const btnAdd = document.querySelector(".btn-add");
const searchInput = document.querySelector("#searchInput");



async function getEmployees() {
  try {
    const { data } = await axios.get(api);
    render(data);
  } catch (error) {
    console.log(error);
  }
}



function render(data) {
  employeeList.innerHTML = "";

  if (data.length === 0) {
    employeeList.innerHTML = `
      <h2 style="color:white;text-align:center;">
        Xodim topilmadi 
      </h2>
    `;
    return;
  }

  data.forEach((item) => {
    employeeList.innerHTML += `
      <div class="employee-card">
        <h2>${item.name}</h2>

        <p><span> Yosh:</span> ${item.age}</p>

        <p><span> Lavozim:</span> ${item.position}</p>

        <p><span> Maosh:</span> ${item.maosh}$</p>

        <p><span> Telefon:</span> ${item.number}</p>

        <div class="actions">
          <button class="delete-btn" onclick="deleteEmployee('${item.id}')">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    `;
  });
}



btnAdd.addEventListener("click", async () => {
  if (
    !fullName.value ||
    !age.value ||
    !position.value ||
    !salary.value ||
    !phone.value
  ) {
    alert("Barcha maydonlarni to'ldiring!");
    return;
  }

  try {
    await axios.post(api, {
      name: fullName.value,
      age: age.value,
      position: position.value,
      maosh: salary.value,
      number: phone.value,
    });

    fullName.value = "";
    age.value = "";
    position.value = "";
    salary.value = "";
    phone.value = "";

    getEmployees();
  } catch (error) {
    console.log(error);
  }
});



window.deleteEmployee = async function (id) {
  try {
    await axios.delete(`${api}/${id}`);
    getEmployees();
  } catch (error) {
    console.log(error);
  }
};



searchInput.addEventListener("input", async () => {
  try {
    const { data } = await axios.get(api);

    const filtered = data.filter((item) =>
      item.name.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    render(filtered);
  } catch (error) {
    console.log(error);
  }
});



getEmployees();