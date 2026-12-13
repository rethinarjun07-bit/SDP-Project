function getDraft() {
  return JSON.parse(localStorage.getItem("jansahaya_draft")) || {};
}

function saveDraft(draft) {
  localStorage.setItem("jansahaya_draft", JSON.stringify(draft));
}

// All submitted reports are kept here
function getReports() {
  return JSON.parse(localStorage.getItem("jansahaya_reports")) || [];
}

// Read the value of an input box by its id
function getValue(id) {
  return document.getElementById(id).value;
}
function saveStep1() {
  var draft = {};
  draft.name = getValue("full-name");
  draft.email = getValue("email-address");
  saveDraft(draft);
}
function saveStep2() {
  var draft = getDraft();
  draft.title = getValue("issue-title");
  draft.category = getValue("issue-category");
  draft.location = getValue("issue-location");
  draft.landmark = getValue("issue-landmark");
  draft.date = getValue("issue-date");
  saveDraft(draft);
}
function saveStep3() {
  var draft = getDraft();
  draft.description = getValue("issue-description");
  saveDraft(draft);
}
function submitReport(urgency, score) {
  var draft = getDraft();
  var reports = getReports();
  var number = reports.length + 1;
  draft.id = "JS-" + String(number).padStart(3, "0");
  draft.urgency = urgency;
  draft.score = score;
  draft.status = "Waiting for Government Verification";
  reports.push(draft);
  localStorage.setItem("jansahaya_reports", JSON.stringify(reports));
  localStorage.setItem("jansahaya_last_id", draft.id);
  localStorage.removeItem("jansahaya_draft");
}
function showLastId() {
  var lastId = localStorage.getItem("jansahaya_last_id");
  if (lastId) {
    document.getElementById("ref-number").textContent = lastId;
  }
}
function categoryClass(category) {
  if (category == "Water Supply") {
    return "water";
  }
  return category.toLowerCase();
}
function addCell(row, text) {
  var cell = document.createElement("td");
  cell.textContent = text;
  row.appendChild(cell);
  return cell;
}
function showReports() {
  var reports = getReports();
  var table = document.getElementById("report-rows");
  for (var i = 0; i < reports.length; i++) {
    var r = reports[i];
    var row = document.createElement("tr");
    row.className = categoryClass(r.category);
    addCell(row, r.id);
    addCell(row, r.title);
    addCell(row, r.category);
    addCell(row, r.location);
    addCell(row, r.date);
    addCell(row, r.urgency + " (" + r.score + "/10)");
    var statusCell = addCell(row, "");
    statusCell.innerHTML = '<span class="status">' + r.status + '</span>';
    var linkCell = addCell(row, "");
    linkCell.innerHTML = '<a href="track.html#' + r.id + '">View</a>';
    // Put the newest report at the top of the table
    table.insertBefore(row, table.firstChild);
  }
}
function showTrackButtons() {
  var reports = getReports();
  var place = document.getElementById("my-report-buttons");
  for (var i = 0; i < reports.length; i++) {
    var link = document.createElement("a");
    link.className = "btn";
    link.href = "#" + reports[i].id;
    link.textContent = reports[i].id;
    place.appendChild(link);
    place.appendChild(document.createTextNode(" "));
  }
}
function showTrackedReport() {
  var id = location.hash.replace("#", "");
  var reports = getReports();
  var box = document.getElementById("my-report");
  box.style.display = "none";
  for (var i = 0; i < reports.length; i++) {
    if (reports[i].id == id) {
      var r = reports[i];
      document.getElementById("t-id").textContent = r.id;
      document.getElementById("t-title").textContent = r.title;
      document.getElementById("t-category").textContent = r.category;
      document.getElementById("t-location").textContent = r.location;
      document.getElementById("t-date").textContent = r.date;
      document.getElementById("t-description").textContent = r.description;
      document.getElementById("t-urgency").textContent = r.score + " / 10 (" + r.urgency + ")";
      box.style.display = "block";
    }
  }
}
