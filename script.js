// Get references to all inputs
const studentNameInput = document.getElementById("studentNameInput");
const congratsInput = document.getElementById("congratsInput");
const coeInput = document.getElementById("coeInput");
const consultancyNameInput = document.getElementById("consultancyNameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const locationInput = document.getElementById("locationInput");
const websiteInput = document.getElementById("websiteInput");
const branch1Input = document.getElementById("branch1Input");
const branch2Input = document.getElementById("branch2Input");

const studentPhotoInput = document.getElementById("studentPhotoInput");
const backgroundInput = document.getElementById("backgroundInput");
const flagInput = document.getElementById("flagInput");
const approvedLogoInput = document.getElementById("approvedLogoInput");
const consultancyLogoInput = document.getElementById("consultancyLogoInput");

const downloadBtn = document.getElementById("downloadBtn");

// Get preview elements
const stdName = document.querySelector(".std_name");
const congratulations = document.querySelector(".congratulations");
const coeText = document.querySelector(".coe_gurante_jpn");
const consultancyName = document.querySelector(".consulatency_logo p");
const emailText = document.querySelector(
  ".consulatency_details p:nth-child(1)",
);
const phoneText = document.querySelector(
  ".consulatency_details p:nth-child(2)",
);
const locationText = document.querySelector(
  ".consulatency_details p:nth-child(3)",
);
const websiteText = document.querySelector(
  ".consulatency_details p:nth-child(4)",
);
const branch1Text = document.querySelector(
  ".consultancy_branch p:nth-child(1)",
);
const branch2Text = document.querySelector(
  ".consultancy_branch p:nth-child(2)",
);

const studentPic = document.querySelector(".std_pic");
const bgImage = document.querySelector(".bg-image");
const flagImg = document.querySelector(".flag img");
const approvedLogoImg = document.querySelector(".approved_logo img");
const consultancyLogoImg = document.querySelector(".consulatency_logo img");

// --------- Set input values to current preview text on page load ---------
window.addEventListener("DOMContentLoaded", () => {
  studentNameInput.value = stdName.textContent;
  congratsInput.value = congratulations.textContent;
  coeInput.value = coeText.textContent;
  consultancyNameInput.value = consultancyName.textContent;
  emailInput.value = emailText.textContent.replace("📧 ", "");
  phoneInput.value = phoneText.textContent.replace("📞 ", "");
  locationInput.value = locationText.textContent.replace("📍 ", "");
  websiteInput.value = websiteText.textContent.replace("🌐 ", "");
  branch1Input.value = branch1Text.textContent;
  branch2Input.value = branch2Text.textContent;
});

// --------- Text Inputs: Update preview live ---------
studentNameInput.addEventListener(
  "input",
  () => (stdName.textContent = studentNameInput.value),
);
congratsInput.addEventListener(
  "input",
  () => (congratulations.textContent = congratsInput.value),
);
coeInput.addEventListener(
  "input",
  () => (coeText.textContent = coeInput.value),
);
consultancyNameInput.addEventListener(
  "input",
  () => (consultancyName.textContent = consultancyNameInput.value),
);
emailInput.addEventListener(
  "input",
  () => (emailText.textContent = "📧 " + emailInput.value),
);
phoneInput.addEventListener(
  "input",
  () => (phoneText.textContent = "📞 " + phoneInput.value),
);
locationInput.addEventListener(
  "input",
  () => (locationText.textContent = "📍 " + locationInput.value),
);
websiteInput.addEventListener(
  "input",
  () => (websiteText.textContent = "🌐 " + websiteInput.value),
);
branch1Input.addEventListener(
  "input",
  () => (branch1Text.textContent = branch1Input.value),
);
branch2Input.addEventListener(
  "input",
  () => (branch2Text.textContent = branch2Input.value),
);

// --------- Image Inputs: Update preview ---------
studentPhotoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    studentPic.style.backgroundImage = `url(${reader.result})`;
  };
  reader.readAsDataURL(file);
});

backgroundInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) bgImage.src = URL.createObjectURL(file);
});

flagInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) flagImg.src = URL.createObjectURL(file);
});

approvedLogoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) approvedLogoImg.src = URL.createObjectURL(file);
});

consultancyLogoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) consultancyLogoImg.src = URL.createObjectURL(file);
});

// --------- Download the live preview as image ---------
downloadBtn.addEventListener("click", async () => {
  const panel = document.querySelector("#live-preview-panel");

  const canvas = await html2canvas(panel, {
    scale: 3, // 🔥 HIGH QUALITY (2 = good, 3 = excellent)
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    imageSmoothingEnabled: true,
  });

  const link = document.createElement("a");
  link.download = "preview_hd.png";
  link.href = canvas.toDataURL("image/png", 1.0); // max quality
  link.click();
});
