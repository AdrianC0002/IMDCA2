// The initSkills function shows the percentage of skill level on each bar for every skill that is displayed.
function initSkills() {
  setSkillBar("pythonBar", 70);
  setSkillBar("excelBar", 85);
  setSkillBar("sqlBar", 65);
  setSkillBar("javaBar", 65);
  setSkillBar("cppBar", 70);
  setSkillBar("htmlBar", 80);

}

function setSkillBar(id, value) {
  const bar = document.getElementById(id);
  if (!bar) return;
  const text = value + "%";
  bar.style.width = text;
  bar.textContent = text;
}

// An alert will pop up which will tell the user that their email/message is sent, once the submit form is clicked
function messageSent() {
  document.getElementById("successEmail").style.display = "block";
}

// This runs the initSkills function when the browser has loaded, and it displays the correct widths and percentages on the skill bars.
window.addEventListener("load", initSkills);

// When "See quick facts" is clicked, the button will change to "hide quick facts".
window.addEventListener("load", function () {
  const collapseEl = document.getElementById("quickFactsCollapse");
  const btn = document.getElementById("quickFactsBtn");

  if (!collapseEl || !btn) return;

  collapseEl.addEventListener("show.bs.collapse", function () {
    btn.textContent = "Hide quick facts";
  });

  collapseEl.addEventListener("hide.bs.collapse", function () {
    btn.textContent = "See quick facts";
  });
});

// Show/hide categories depending on what category is chosen 
function showAwardsCategory() {
  const value = document.getElementById("awardsSelect").value;
  const certs = document.getElementById("certsSection");
  const awards = document.getElementById("awardsSection");

  if (value === "all") {
    certs.style.display = "block";
    awards.style.display = "block";
  }
  else if (value === "certs") {
    certs.style.display = "block";
    awards.style.display = "none";
  }
  else {
    certs.style.display = "none";
    awards.style.display = "block";
  }
}

function showAwardImage(event) {
  const img = event.target;
  const src = img.getAttribute("src");

  const modalImage = document.querySelector("#awardModal .modal-img");
  const title = document.getElementById("awardModalTitle");
  const desc = document.getElementById("awardModalDesc");

  if (!modalImage) return;

  modalImage.src = src;
  title.textContent = img.dataset.title || "Award/Cert";
  desc.textContent = img.dataset.desc || "";

  const myModal = new bootstrap.Modal(document.getElementById("awardModal"));
  myModal.show();
}


function showJobDetails(btn) {
  const title = btn.dataset.title;
  const dates = btn.dataset.dates;
  const imgSrc = btn.dataset.img;
  const points = btn.dataset.points || "";

  document.getElementById("jobModalTitle").textContent = title;
  document.getElementById("jobModalDates").textContent = dates;

  const img = document.getElementById("jobModalImg");
  img.src = imgSrc;

  const ul = document.getElementById("jobModalList");
  ul.innerHTML = "";

  points.split("|").forEach((p) => {
    const text = p.trim();
    if (text.length > 0) {
      const li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    }
  });

  const myModal = new bootstrap.Modal(document.getElementById("jobModal"));
  myModal.show();
}