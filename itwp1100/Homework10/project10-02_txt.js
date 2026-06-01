"use strict";
/*    JavaScript 7th Edition
      Chapter 10
      Project 10-02

      Project to create a drag and drop tangram puzzle
      Author: Brent Larke
      Date:   4/13/2024

      Filename: project10-02.js
*/

// Reference to the tangram puzzle board
let puzzleBoard = document.getElementById("puzzle");
// Counter for the zIndex style of each puzzle piece
let zCounter = 1;
let eventX, eventY, tanX, tanY;

// Node list representing the tangram pieces
let tans = document.querySelectorAll("div#puzzle > img");

// Function to rotate a tan by a specified number of degrees
function rotateTan(elem, deg) {
   const obj = window.getComputedStyle(elem, null);
   const matrix = obj.getPropertyValue("transform");
   let angle = 0;
   if (matrix !== "none") {
      const values = matrix.split('(')[1].split(')')[0].split(',');
      const a = values[0];
      const b = values[1];
      angle = Math.round(Math.atan2(b, a) * (180/Math.PI));      
   }
   
   if (angle < 0) {
      angle += 360;
   }
   
   let newAngle = angle + deg;
   
   elem.style.transform = "rotate(" + newAngle + "deg)";
}
for (let piece of tans){
   piece.addEventListener("pointerdown",grabtan)
}

function grabtan(e){
   console.log("Pointer down on piece:", e.target);
   if(e.shiftKey){
      
      rotateTan(e.target,15);
      
   
   } else {
      eventX = e.clientX;
      eventY = e.clientY;

      e.target.style.touchAction = "none";
      zCounter+=1;
      e.target.style.zIndex = zCounter;

      tanX = e.target.offsetLeft;
      tanY = e.target.offsetTop;

      e.target.addEventListener("pointermove",moveTan);
      e.target.addEventListener("pointerup",dropTan);
   }
}
function moveTan(e){
   console.log("Moving piece:", e.target);
   let diffX = e.clientX - eventX;
   let diffY = e.clientY - eventY;
   
   let target = e.target;
   
   
   //Update the initial position of the pointer
   target.style.left = tanX + diffX + 'px';
   target.style.top = tanY + diffY + 'px';
   

}
function dropTan(e){

   console.log("Dropping piece:", e.target);
   e.target.removeEventListener('pointermove', moveTan);
   e.target.removeEventListener('pointerup', dropTan);
}
