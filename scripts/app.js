import { fetchCourses, fetchLessons } from "./api.js";
import { showStatus, showCourses, showLessons } from "./ui.js";

const searchInput = document.querySelector("#course-search");
const categorySelect = document.querySelector("#course-category");
const sortSelect = document.querySelector("#course-sort");

let allCourses = [];

function readFromURL() {
  const params = new URLSearchParams(location.search);
  searchInput.value = params.get("search") ?? "";
  categorySelect.value = params.get("category") ?? "";
  if (categorySelect.selectedIndex === -1) categorySelect.value = ""; 
}

function saveToURL(search, category) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);
  const query = params.toString() ? `?${params}` : "";
  history.replaceState(null, "", `${location.pathname}${query}${location.hash}`);
}

function updateCourses() {
  if (allCourses.length === 0) return;

  const typed = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const matches = allCourses.filter((course) =>
    course.title.toLowerCase().includes(typed) &&
    (category === "" || course.category === category)
  );

  matches.sort((a, b) =>
    sortSelect.value === "asc"
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  );

  saveToURL(typed, category);
  showCourses(matches);
  showStatus("#course-status", matches.length === 0 ? "No courses match your search." : "");
}

async function loadData() {
  showStatus("#course-status", "Loading courses...");
  showStatus("#lesson-status", "Loading lessons...");

  try {
    const [courses, lessons] = await Promise.all([fetchCourses(), fetchLessons()]);

    allCourses = courses;
    showStatus("#course-status", courses.length === 0 ? "No courses available yet." : "");
    updateCourses();

    showLessons(lessons);
    showStatus("#lesson-status", lessons.length === 0 ? "No lessons available yet." : "");
  } catch (error) {
    console.error(error);
    showStatus("#course-status", "Could not load courses. Please refresh the page.");
    showStatus("#lesson-status", "Could not load lessons. Please refresh the page.");
  }
}

searchInput.addEventListener("input", updateCourses);
categorySelect.addEventListener("change", updateCourses);
sortSelect.addEventListener("change", updateCourses);

readFromURL();
loadData();