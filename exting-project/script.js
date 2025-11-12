"use strict";

const okButton = document.getElementById('btn');
    const resultParagraph = document.getElementById('Results');

    okButton.addEventListener('click', function () {
      let userReady = confirm("Are you ready?");
      console.log(userReady);

      if (userReady) {
        resultParagraph.textContent = '✅ User confirmation status: Ready';
        alert('User is Ready!');
      } else {
        resultParagraph.textContent = '❌ User confirmation status: Not Ready';
        alert('User is NOT Ready!');
      }
    });