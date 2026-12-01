const target = document.querySelector(".accordion-collapse" + location.hash);
if (location.hash && target) {
  bootstrap.Collapse.getOrCreateInstance(target).show();
  target.parentElement.scrollIntoView();
}
