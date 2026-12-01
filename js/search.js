const resources = [
  {
    title: "Disability Compensation",
    page: "Benefits",
    url: "benefits.html#disability",
    keywords: "disability claim rating compensation money injury",
  },
  {
    title: "VA Health Care Enrollment",
    page: "Benefits",
    url: "benefits.html#healthcare",
    keywords: "enroll health care insurance sign up apply",
  },
  {
    title: "GI Bill & Education Benefits",
    page: "Benefits",
    url: "benefits.html#gibill",
    keywords: "gi bill college school tuition education",
  },
  {
    title: "VA Home Loans",
    page: "Benefits",
    url: "benefits.html#homeloans",
    keywords: "home loan house mortgage buy housing",
  },
  {
    title: "WV State Benefits",
    page: "Benefits",
    url: "benefits.html#state",
    keywords: "state wvdva license plate hunting fishing nursing home",
  },
  {
    title: "Veterans Crisis Line",
    page: "Health",
    url: "health.html",
    keywords: "crisis 988 suicide help talk emergency",
  },
  {
    title: "VA Medical Centers",
    page: "Health",
    url: "health.html",
    keywords:
      "hospital doctor clinic beckley clarksburg huntington martinsburg",
  },
  {
    title: "Mental Health Support",
    page: "Health",
    url: "health.html",
    keywords:
      "mental health ptsd counseling depression vet center support group",
  },
  {
    title: "Finding a Job",
    page: "Jobs & Education",
    url: "jobs.html",
    keywords: "job work career hire employment workforce",
  },
  {
    title: "Going Back to School",
    page: "Jobs & Education",
    url: "jobs.html",
    keywords: "school college class degree bridgevalley marshall",
  },
  {
    title: "Resume Tips",
    page: "Jobs & Education",
    url: "jobs.html",
    keywords: "resume cv mos military experience interview",
  },
  {
    title: "Upcoming Events",
    page: "Events",
    url: "events.html",
    keywords: "event job fair clinic meetup volunteer calendar",
  },
  {
    title: "Contact Us",
    page: "Contact",
    url: "contact.html",
    keywords: "contact help question service officer email",
  },
];

const fuse = new Fuse(resources, {
  keys: ["title", "keywords", "page"],
  threshold: 0.4,
  ignoreLocation: true,
});

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("site-search");
const searchResults = document.getElementById("searchResults");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const query = searchInput.value.trim();
  searchResults.innerHTML = "";
  if (query === "") return;

  const results = fuse.search(query).slice(0, 5);

if (results.length === 0) {
  const message = document.createElement("p");
  message.className = "mb-0";
  message.textContent = `No results found for "${query}". Try "benefits", "jobs", or "health", or browse the menu above.`;
  searchResults.appendChild(message);
  return;
}

  const list = document.createElement("ul");
  list.className = "list-unstyled mb-0";
  results.forEach(function (result) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = result.item.url;
    link.textContent = result.item.title;
    item.appendChild(link);
    item.append(" - " + result.item.page);
    list.appendChild(item);
  });
  searchResults.appendChild(list);
});
