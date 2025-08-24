var siteNameInput = document.getElementById("siteName");
var siteURLInput = document.getElementById("siteUrl");
var submitBTN = document.getElementById("submit");
var rowData = document.getElementById("rowData");
var err = document.querySelectorAll(".error");
var check = document.querySelectorAll(".check");
var overlay = document.querySelector(".overlay");
var closeOverlay = document.getElementById("closeOverlay");

// console.log(err);

var siteList;
if (localStorage.getItem("bookmarks") != null) {
  siteList = JSON.parse(localStorage.getItem("bookmarks"));
  displayBookmarks(siteList);
} else {
  siteList = [];
}

function addBookmark() {
  if (
    regexURL.test(siteURLInput.value) &&
    regexName.test(siteNameInput.value)
  ) {
    var bookmark = {
      name: siteNameInput.value,
      url: siteURLInput.value,
    };

    siteList.push(bookmark);
    // console.log(siteList);
    localStorage.setItem("bookmarks", JSON.stringify(siteList));
    displayBookmarks(siteList);
    errors();
    clrForm();
  } else {
    overlay.style.visibility = "visible";
  }
}

function displayBookmarks(arr) {
  var box = "";
  for (var i = 0; i < arr.length; i++) {
    box += `<tr>
            <td>${i + 1}</td>
            <td>${arr[i].name}</td>
            <td>
              <a href="${
                arr[i].url
              }" target="_blank" class="btn visit text-white">
                <i class="fa-solid fa-eye"></i> visit
              </a>
            </td>
            <td>
              <button class="btn delete text-white" onclick="deleteRow(${i})">
                <i class="fa-solid fa-trash"></i> Delete
              </button>
            </td>
          </tr>`;
  }

  rowData.innerHTML = box;
}

function clrForm() {
  siteNameInput.value = null;
  siteURLInput.value = null;
}

function deleteRow(deleteIndex) {
  siteList.splice(deleteIndex, 1);
  localStorage.setItem("bookmarks", JSON.stringify(siteList));
  displayBookmarks(siteList);
}

var regexURL = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-z]{2,}(\/.*)?$/;

function urlValidation() {
  if (regexURL.test(siteURLInput.value)) {
    siteURLInput.style.boxShadow = "0 0 0 0.25rem rgba(25, 135, 84, .25)";
    siteURLInput.style.borderColor = "#198754";
    check[1].style.display = "block";
    err[1].style.display = "none";
  } else {
    siteURLInput.style.boxShadow = "0 0 0 0.25rem rgba(220, 53, 69, .25)";
    siteURLInput.style.borderColor = "#dc3545";
    check[1].style.display = "none";
    err[1].style.display = "block";
  }
}

var regexName = /^[a-zA-Z0-9]{3,}$/;

function nameValidation() {
  if (regexName.test(siteNameInput.value)) {
    siteNameInput.style.boxShadow = "0 0 0 0.25rem rgba(25, 135, 84, .25)";
    siteNameInput.style.borderColor = "#198754";
    check[0].style.display = "block";
    err[0].style.display = "none";
  } else {
    siteNameInput.style.boxShadow = "0 0 0 0.25rem rgba(220, 53, 69, .25)";
    siteNameInput.style.borderColor = "#dc3545";
    check[0].style.display = "none";
    err[0].style.display = "block";
  }
}

function errors() {
  if (
    !regexURL.test(siteURLInput.value) ||
    !regexName.test(siteNameInput.value)
  ) {
    overlay.style.visibility = "visible";
  } else {
    overlay.style.visibility = "hidden";
  }
}

function closeInstructions() {
  overlay.style.visibility = "hidden";
}
