# Frontend Mentor - Bento grid solution

This is a solution to the [Bento grid challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/bento-grid-RMydElrlOj). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size

### Screenshot

![Desktop screenshot](./image.png)

### Links

- Solution URL: [Add solution URL here](https://github.com/Clonephaze/Bento-Box)
- Live Site URL: [Add live site URL here](https://clonephaze.github.io/Bento-Box/)

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Vanilla JavaScript
- `clamp()` for fluid typography
- CSS transitions & keyframe animations
- `IntersectionObserver` API
- `localStorage` for theme persistence

### What I learned

The biggest lesson was that **not every layout is a single grid**. The design has a left column (Create + AI cards) whose row heights are completely independent from the right side's 3×3 grid. Trying to force it into one CSS Grid was impossible — the row heights would conflict. The solution: a flex container with a left column (`flex-direction: column`) and a right section (`display: grid`).

```css
/* The trick: left flex column + right CSS grid */
.bento-grid {
  display: flex;
  gap: 1.5rem;
}

.bento-left {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 0 0 24%;
}

.bento-right {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  flex: 1;
}
```

I also learned how to use `display: contents` to dissolve wrapper elements on mobile so child cards participate directly in the parent flex layout — this makes reordering with `order` work across both containers:

```css
@media (max-width: 768px) {
  .bento-left { display: contents; }
  .bento-right { display: contents; }
}
```

For the bento aesthetic, images intentionally overflow their cards using negative margins and widths >100%, clipped by `overflow: hidden` on the card. Each card required different overflow handling, and all of those desktop tricks needed resetting on mobile.

Building a multi-theme system with CSS custom properties was surprisingly clean — every color goes through a variable, and theme switching is just toggling `data-theme` on the `<html>` element:

```js
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('bentoTheme', theme);
}
```

### Continued development

- Replacing static image assets with actual SVG/CSS elements that inherit theme colors — the white backgrounds on chart images look odd on dark/colored themes

## Author

- Website - [Clonephaze](https://www.clonecore.net/)
- Frontend Mentor - [@Clonephaze](https://www.frontendmentor.io/profile/Clonephaze)
