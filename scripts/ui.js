
function escapeHTML(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML.replaceAll('"', "&quot;");
}

export function showStatus(selector, statusMsg) {
  const element = document.querySelector(selector);
  if(element) {
    element.textContent = statusMsg;
  }
  
}

export function showCourses(courses) {
  const courseContainer = document.querySelector(".card-grid");
  courseContainer.innerHTML = courses.map((course) => {
    return `
    <article class="course-card">
      <img
        src="${escapeHTML(course.imgSrc)}"
        alt="${escapeHTML(course.imgAlt)}"
        class="card-img"
        loading="lazy"/>
      <div class="card-body">
        <h3>${escapeHTML(course.title)}</h3>
        <p>
          ${escapeHTML(course.description)}
        </p>
        <a href="#lesson-${escapeHTML(course.id)}">View Course</a>
      </div>
    </article>`;
  }).join("");

}

export function showLessons(lessons) {
  const lessonContainer = document.querySelector("#lessons");
  lessonContainer.innerHTML = lessons.map((lesson) => {
    return `
    <article id="lesson-${escapeHTML(lesson.id)}">
							<h3>${escapeHTML(lesson.title)}</h3>
							<p>${escapeHTML(lesson.description)}</p>
							<aside>
								<p>${escapeHTML(lesson.extraNote)}</p>
							</aside>
						</article>`
  }).join("");

}