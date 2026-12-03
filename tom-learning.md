# Tom's theme-learning notes

## Prompts

- How minimal is it to match an Angular/ng-bootstrap app's Bootstrap theme to the browser's light/dark preference?
- Could the same behavior be done with Angular bindings or CSS instead of a script in `index.html`?
- How can a React app set its theme before the first paint, especially when it remembers a user's choice?
- What changes when a React app uses Tailwind, daisyUI, and LocalForage/IndexedDB for the saved theme?

## Takeaways

- Bootstrap 5.3 includes light and dark color modes, selected with `data-bs-theme`. A small early script can set it from `prefers-color-scheme` and follow later OS preference changes.
- Angular can instead read `matchMedia` in component code and bind the result to `data-bs-theme` in a template. CSS alone cannot set that HTML attribute; scoping the attribute to an app container also means the page background needs to follow the theme.
- For React with daisyUI, the corresponding theme attribute is `data-theme`. Setting it before React renders can avoid a flash, while React state should use the same resolved choice.
- LocalForage is asynchronous because IndexedDB is asynchronous, so a head script cannot synchronously read its saved theme before first paint. The tradeoffs are a synchronous hint in localStorage/cookie, initially using the system theme and updating after IndexedDB loads, or delaying the app until it loads. For a single small theme preference, localStorage may be a simpler fit.
