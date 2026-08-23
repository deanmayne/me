// HashRouter uses the URL hash for routing, so a plain `href="#id"` anchor
// would make the router try to navigate to a route named "id" instead of
// scrolling to an element — this intercepts the click and scrolls manually.
export const scrollToSection = (event, id) => {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};
