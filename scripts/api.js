function isFilled(value) {
  if(typeof value === "string") {
    return value.trim() !== "";
  }
  return Number.isFinite(value);
}

function cleanList(data, requiredFields) {
  if(!Array.isArray(data)) {
    throw new Error("Data is not a list");
  }

  const validItems = data.filter((item) => {
   return requiredFields.every((field) => isFilled(item?.[field]));
  });

  if(data.length > 0 && validItems.length === 0) {
    throw new Error("No usable records.");
  }

  return validItems;
}

async function fetchList(url, requiredFields) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
  const response = await fetch(url, { signal: controller.signal } );
  if(!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
  return cleanList(await response.json(), requiredFields);
} finally {
    clearTimeout(timer);
}
}


export async function fetchCourses () {
  return fetchList("./data/courses.json", ["id", "imgSrc", "imgAlt", "title", "description", "category"]);
}

export async function fetchLessons () {
 return fetchList("./data/lessons.json", ["id", "title", "description", "extraNote"]);
 
}
