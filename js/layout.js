const header = `
  <aside class="crisis-bar" aria-label="Veterans Crisis Line">
    <i class="fa-solid fa-phone" aria-hidden="true"></i>
    In crisis? <a href="tel:988">Dial 988, then press 1</a> or text
    <a href="sms:838255">838255</a> for the Veterans Crisis Line.
  </aside>

  <header class="sticky-top">
    <nav class="navbar navbar-expand-lg site-nav" aria-label="Main">
      <div class="container">
        <a class="navbar-brand" href="index.html">
          <img src="images/brand/logo.svg" alt="" width="40" height="40" />
          WV Vet <span>Connect</span>
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navLinks"
          aria-controls="navLinks"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navLinks">
          <ul class="navbar-nav mx-auto">
            <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="benefits.html">Benefits</a></li>
            <li class="nav-item"><a class="nav-link" href="health.html">Health</a></li>
            <li class="nav-item"><a class="nav-link" href="jobs.html">Jobs &amp; Education</a></li>
            <li class="nav-item"><a class="nav-link" href="events.html">Events</a></li>
            <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
          </ul>
          <a class="btn btn-gold rounded-pill px-4" href="contact.html">Find Help</a>
        </div>
      </div>
    </nav>
  </header>
`;

const footer = `
  <footer class="site-footer pt-5 pb-4">
    <div class="container">
      <div class="row g-4">
        <div class="col-12 col-md-5">
          <h2>WV Vet Connect</h2>
          <p class="mb-0">
            A resource hub that helps West Virginia veterans and their families
            find benefits, health care, jobs, and local support in one place.
          </p>
        </div>
        <div class="col-6 col-md-3">
          <h2>Quick Links</h2>
          <ul class="list-unstyled mb-0">
            <li><a href="benefits.html">Benefits</a></li>
            <li><a href="health.html">Health &amp; Mental Health</a></li>
            <li><a href="jobs.html">Jobs &amp; Education</a></li>
            <li><a href="events.html">Events</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="col-6 col-md-4">
          <h2>Get Help Now</h2>
          <p class="mb-1">
            Veterans Crisis Line:<br />
            <a href="tel:988">Dial 988, then press 1</a>
          </p>
          <p class="mb-0">
            WV Department of Veterans Assistance:<br />
            <a href="https://veterans.wv.gov" target="_blank" rel="noopener">veterans.wv.gov</a>
          </p>
        </div>
      </div>
      <hr class="my-4" />
      <p class="small text-center mb-0">
        &copy; 2026 WV Vet Connect | Jeremy Francis | Intermediate Web Design.
        This is a student project and is not affiliated with the VA.
      </p>
    </div>
  </footer>
`;

document.getElementById("site-header").outerHTML = header;

let page = location.pathname.split("/").pop() || "index.html";
if (!page.endsWith(".html")) {
  page += ".html";
}

document.querySelectorAll(".site-nav .nav-link").forEach(function (link) {
  if (link.getAttribute("href") === page) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("site-footer").outerHTML = footer;
});
