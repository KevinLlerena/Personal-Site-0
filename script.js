
/* ========================================
   GRID HOVER EFFECTS
======================================== */

// Select all grid boxes on the page
const boxes = document.querySelectorAll('.box');

// Attach hover listeners to each box
boxes.forEach((box) => {
  box.addEventListener('mouseenter', () => {
    box.classList.add('pop');
  });

  box.addEventListener('mouseleave', () => {
    box.classList.remove('pop');
  });
});
