"use strict";
(() => {
  const form = document.getElementById("campaign-form");
  const feedback = document.getElementById("feedback");
  const errors = document.getElementById("errors");
  const state = document.getElementById("campaign-state");
  const key = "clubflow.campaign.CF-2026-01.v1";
  const fields = [...form.querySelectorAll("input, textarea")];
  const value = id => document.getElementById(id).value.trim();
  function setState(text) { state.textContent = text; state.dataset.state = text; }
  function clearErrors() {
    errors.replaceChildren(); errors.hidden = true;
    form.querySelectorAll(".field-error").forEach(e => e.remove());
    fields.forEach(field => {
      field.removeAttribute("aria-invalid");
      const ids = (field.getAttribute("aria-describedby") || "").split(" ").filter(id => id && !id.endsWith("-error"));
      if (ids.length) field.setAttribute("aria-describedby", ids.join(" ")); else field.removeAttribute("aria-describedby");
    });
  }
  function validate() {
    clearErrors();
    const issues = [];
    fields.forEach(field => {
      const label = document.querySelector(`label[for="${field.id}"]`).textContent;
      if (!field.value.trim()) issues.push([field, `${label} is required.`]);
      else if (!field.validity.valid) issues.push([field, field.type === "number" ? "Quota must be a whole number from 1 to 999." : `Enter a valid ${label.toLowerCase()}.`]);
    });
    const opening = document.getElementById("opening"), closing = document.getElementById("closing");
    if (opening.value && closing.value && opening.value >= closing.value) issues.push([closing, "Closing date must be after the opening date."]);
    if (closing.value && closing.value >= "2026-11-10") issues.push([closing, "Applications must close before interviews on November 10, 2026."]);
    if (!issues.length) return true;
    const heading = document.createElement("h2"); heading.textContent = "Check the campaign before publishing"; errors.append(heading);
    const list = document.createElement("ul");
    issues.forEach(([field, message]) => {
      field.setAttribute("aria-invalid", "true");
      let inline = document.getElementById(`${field.id}-error`);
      if (!inline) {
        inline = document.createElement("span"); inline.id = `${field.id}-error`; inline.className = "field-error"; field.after(inline);
        field.setAttribute("aria-describedby", [field.getAttribute("aria-describedby"), inline.id].filter(Boolean).join(" "));
      }
      inline.textContent += (inline.textContent ? " " : "") + message;
      const li = document.createElement("li"), a = document.createElement("a"); a.href = `#${field.id}`; a.textContent = message; li.append(a); list.append(li);
    });
    errors.append(list); errors.hidden = false; errors.focus();
    feedback.textContent = "Publication blocked. Your entries are preserved; correct the listed fields.";
    return false;
  }
  function updateQuota() {
    const quotas = [1,2,3].map(n => document.getElementById(`quota-${n}`));
    document.getElementById("total-quota").textContent = quotas.every(q => q.validity.valid && q.value !== "") ? quotas.reduce((sum,q) => sum + Number(q.value), 0) : "Check quotas";
    const departments = [1,2,3].map(n => value(`department-${n}`).toLocaleLowerCase()).filter(Boolean);
    document.getElementById("department-count").textContent = new Set(departments).size;
    const dateLabel = id => {
      const raw = value(id);
      if (!raw) return "Not set";
      return new Date(`${raw}T00:00:00`).toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"});
    };
    document.getElementById("summary-dates").textContent = `${dateLabel("opening")} to ${dateLabel("closing")}`;
    [1,2,3].forEach(n => {
      document.getElementById(`card-department-${n}`).textContent = value(`department-${n}`) || "Department not set";
      document.getElementById(`card-title-${n}`).textContent = value(`title-${n}`) || "Position title not set";
      const q = document.getElementById(`quota-${n}`);
      document.getElementById(`card-quota-${n}`).textContent = q.value && q.validity.valid ? `${q.value} places` : "Check quota";
    });
  }
  function preview() {
    document.getElementById("preview-heading").textContent = value("campaign-name") || "Campaign name not entered";
    document.getElementById("preview-host").textContent = value("host-club");
    document.getElementById("preview-description").textContent = value("description");
    document.getElementById("preview-dates").textContent = `${value("opening") || "Opening date not set"} to ${value("closing") || "Closing date not set"}`;
    document.getElementById("preview-instructions").textContent = value("instructions");
    const container = document.getElementById("preview-positions"); container.replaceChildren();
    [1,2,3].forEach(n => {
      const article = document.createElement("article");
      article.className = `preview-position preview-${["content", "design", "event"][n - 1]}`;
      const header = document.createElement("div"); header.className = "preview-card-heading";
      const department = document.createElement("p"); department.className = "eyebrow"; department.textContent = value(`department-${n}`);
      const quota = document.createElement("span"); quota.className = "quota-badge"; quota.textContent = `${value(`quota-${n}`)} places`;
      header.append(department, quota); article.append(header);
      const title = document.createElement("h4"); title.textContent = value(`title-${n}`); article.append(title);
      [["", value(`job-${n}`)], ["Requirements: ", value(`requirements-${n}`)]].forEach(([label,text]) => {
        const paragraph = document.createElement("p"), strong = document.createElement("strong");
        strong.textContent = label; paragraph.append(strong, document.createTextNode(text)); article.append(paragraph);
      });
      container.append(article);
    });
  }
  function store(status) {
    try {
      localStorage.setItem(key, JSON.stringify({status, fields: Object.fromEntries(fields.map(f => [f.id, f.value]))}));
      return true;
    } catch { return false; }
  }
  document.getElementById("save-draft").disabled = false;
  document.getElementById("publish").disabled = false;
  document.getElementById("action-availability").textContent = "Publish validates required fields, date order and quotas; any errors appear above.";
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && ["Draft", "Published"].includes(saved.status) && saved.fields && typeof saved.fields === "object") {
      fields.forEach(field => { if (typeof saved.fields[field.id] === "string") field.value = saved.fields[field.id]; });
      setState(saved.status); preview();
      feedback.textContent = `Restored local ${saved.status.toLowerCase()} from this browser. No backend data is synchronized.`;
    }
  } catch { feedback.textContent = "Local storage is unavailable or unreadable. You can still edit, preview and validate; saving may be unavailable."; }
  updateQuota();
  form.addEventListener("input", () => { setState("Draft"); updateQuota(); feedback.textContent = "Unsaved draft changes. Preview again to review your current entries."; });
  document.getElementById("save-draft").addEventListener("click", () => {
    clearErrors(); setState("Draft");
    feedback.textContent = store("Draft") ? "Draft saved in this browser. It has not been published." : "Draft could not be saved: browser storage is unavailable. Keep this page open to retain your entries.";
  });
  document.getElementById("preview-link").addEventListener("click", () => {
    preview();
    feedback.textContent = "Student preview updated below. Preview does not publish the campaign.";
    document.getElementById("student-preview").focus();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!validate()) return;
    preview(); setState("Published");
    feedback.textContent = store("Published") ? "Campaign published in this local prototype. State saved in this browser only; no public campaign or applications were created." : "Campaign validated as published for this session only. Browser storage failed; this state will not survive a reload. No public campaign was created.";
  });
})();
