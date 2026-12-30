'use strict';

// static class list for frontend demo (no backend)
const gymSessions = [
  { day: 'Mon', time: '06:00 - 07:00', name: 'Powerlifting Basics',  coach: 'Marcus Reed',  intensity: 'High'   },
  { day: 'Mon', time: '18:00 - 19:00', name: 'HIIT Fusion',         coach: 'Jessica Lane', intensity: 'High'   },
  { day: 'Mon', time: '19:30 - 20:30', name: 'Yoga Flow',           coach: 'Sara Ahmed',   intensity: 'Low'    },

  { day: 'Tue', time: '07:00 - 08:00', name: 'Hypertrophy Split',   coach: 'Ryan Cole',    intensity: 'Medium' },
  { day: 'Tue', time: '17:30 - 18:30', name: 'Spin & Sweat',        coach: 'Jessica Lane', intensity: 'High'   },
  { day: 'Tue', time: '20:00 - 21:00', name: 'Core Crusher',        coach: 'Ryan Cole',    intensity: 'Medium' },

  { day: 'Wed', time: '06:00 - 07:00', name: 'Powerlifting Basics', coach: 'Marcus Reed',  intensity: 'High'   },
  { day: 'Wed', time: '18:00 - 19:00', name: 'Boxing Fit',          coach: 'Omar Khan',    intensity: 'High'   },
  { day: 'Wed', time: '19:30 - 20:30', name: 'Mobility & Stretch',  coach: 'Sara Ahmed',   intensity: 'Low'    },

  { day: 'Thu', time: '07:00 - 08:00', name: 'Full Body Burn',      coach: 'Jessica Lane', intensity: 'High'   },
  { day: 'Thu', time: '17:30 - 18:30', name: 'Hypertrophy Split',   coach: 'Ryan Cole',    intensity: 'Medium' },
  { day: 'Thu', time: '20:00 - 21:00', name: 'Beginner Strength',   coach: 'Marcus Reed',  intensity: 'Low'    },

  { day: 'Fri', time: '06:00 - 07:00', name: 'HIIT Fusion',         coach: 'Jessica Lane', intensity: 'High'   },
  { day: 'Fri', time: '18:00 - 19:00', name: 'Boxing Fit',          coach: 'Omar Khan',    intensity: 'High'   },
  { day: 'Fri', time: '19:00 - 20:00', name: 'Yoga Flow',           coach: 'Sara Ahmed',   intensity: 'Low'    },

  { day: 'Sat', time: '09:00 - 10:00', name: 'Weekend Warrior WOD', coach: 'Ryan Cole',    intensity: 'High'   },
  { day: 'Sat', time: '10:30 - 11:30', name: 'Family Bootcamp',     coach: 'Marcus Reed',  intensity: 'Medium' },
  { day: 'Sat', time: '11:30 - 12:15', name: 'Stretch & Recover',   coach: 'Sara Ahmed',   intensity: 'Low'    },

  { day: 'Sun', time: '10:00 - 11:00', name: 'Sunday Reset Yoga',   coach: 'Sara Ahmed',   intensity: 'Low'    },
  { day: 'Sun', time: '17:00 - 18:00', name: 'Open Gym Coaching',   coach: 'Ryan Cole',    intensity: 'Medium' }
];

const scheduleBody = document.getElementById('scheduleBody');

function getIntensityBadge(level) {
  return 'intensity-' + level.toLowerCase();
}

function buildScheduleRows(dayFilter) {
  let tableHtml = '';

  for (let idx = 0; idx < gymSessions.length; idx++) {
    const item = gymSessions[idx];

    if (dayFilter === 'all' || item.day === dayFilter) {
      tableHtml += '<tr>' +
        '<td class="day-cell">' + item.day + '</td>' +
        '<td>' + item.time + '</td>' +
        '<td class="class-name">' + item.name + '</td>' +
        '<td>' + item.coach + '</td>' +
        '<td><span class="intensity-tag ' + getIntensityBadge(item.intensity) + '">' + item.intensity + '</span></td>' +
      '</tr>';
    }
  }

  if (tableHtml === '') {
    tableHtml = '<tr><td colspan="5" style="text-align:center;">No classes found for this day.</td></tr>';
  }

  scheduleBody.innerHTML = tableHtml;
}

const filterBtns = document.querySelectorAll('.day-btn');

for (let i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener('click', function () {
    for (let k = 0; k < filterBtns.length; k++) {
      filterBtns[k].classList.remove('active');
    }
    this.classList.add('active');
    buildScheduleRows(this.dataset.day);
  });
}

buildScheduleRows('all');

const enquiryForm = document.getElementById('enquiryForm');

function markInputError(id, text) {
  const el = document.getElementById(id);
  const errEl = document.getElementById(id + 'Error');
  el.classList.add('invalid');
  errEl.textContent = text;
}

function clearInputError(id) {
  const el = document.getElementById(id);
  const errEl = document.getElementById(id + 'Error');
  el.classList.remove('invalid');
  errEl.textContent = '';
}

enquiryForm.addEventListener('submit', function (e) {
  e.preventDefault(); // local check only, no server submit

  let validForm = true;

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const interest = document.getElementById('interest').value;
  const message = document.getElementById('message').value.trim();

  clearInputError('firstName');
  clearInputError('lastName');
  clearInputError('email');
  clearInputError('interest');
  clearInputError('message');

  if (firstName === '') {
    markInputError('firstName', 'First name is required.');
    validForm = false;
  }

  if (lastName === '') {
    markInputError('lastName', 'Last name is required.');
    validForm = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    markInputError('email', 'Email address is required.');
    validForm = false;
  } else if (!emailPattern.test(email)) {
    markInputError('email', 'Please enter a valid email address.');
    validForm = false;
  }

  if (interest === '') {
    markInputError('interest', 'Please choose an option.');
    validForm = false;
  }

  if (message === '') {
    markInputError('message', 'Please write a short message.');
    validForm = false;
  } else if (message.length < 10) {
    markInputError('message', 'Message should be at least 10 characters.');
    validForm = false;
  }

  const successBox = document.getElementById('formSuccess');
  if (validForm) {
    successBox.textContent = 'Thank you, ' + firstName + '! Your enquiry has been noted. (Demo only - no data is sent.)';
    successBox.classList.add('visible');
    enquiryForm.reset();
  } else {
    successBox.classList.remove('visible');
  }
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

const menuLinks = navLinks.querySelectorAll('a');
for (let i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
}