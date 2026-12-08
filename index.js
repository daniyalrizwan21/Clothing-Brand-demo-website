
var bagButton = document.getElementById('bag');            // upar wala Bag button
var addButtons = document.querySelectorAll('.add');        // saare "Add to bag" buttons
var form = document.getElementById('form');                // contact form
var message = document.getElementById('message');          // form ke neeche ka message

var count = 0;

addButtons.forEach(function (button) {

  button.addEventListener('click', function () {

    if (button.classList.contains('added')) {
      // pehle se add tha to ab nikal do
      button.classList.remove('added');
      button.textContent = 'Add to bag';
      count = count - 1;
    } else {
      // add nahi tha to ab add kar do
      button.classList.add('added');
      button.textContent = 'Added';
      count = count + 1;
    }

    bagButton.textContent = 'Bag (' + count + ')';
  });
});

form.addEventListener('submit', function (event) {
  event.preventDefault();   // page ko reload hone se roko
  message.textContent = 'Thank you! We will email you soon.';
  form.reset();             // email ka dabba khali kar do
});
