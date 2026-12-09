"use strict";

const form = document.querySelector(".dealer-service-form");
const status = form.querySelector("[role=status]");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name").trim();
  const vehicle = data.get("vehicle").trim();
  const phone = data.get("phone").replace(/[\s()-]/g, "");
  const details = data.get("details").trim();

  if (!name || !vehicle || !/^(?:\+91|91|0)?[6-9]\d{9}$/.test(phone)) {
    status.textContent = "Enter your name, vehicle and a valid Indian mobile number.";
    return;
  }

  const lines = [
    "B.U. Bhandari Honda — " + form.dataset.service,
    "Request: " + data.get("request"),
    "Preferred location: " + data.get("branch"),
    "Name: " + name,
    "Mobile: " + phone,
    "Vehicle: " + vehicle,
  ];
  if (details) lines.push("Details: " + details);
  window.location.assign("https://wa.me/919881196633?text=" + encodeURIComponent(lines.join("\n")));
});

form.querySelector("button").disabled = false;
