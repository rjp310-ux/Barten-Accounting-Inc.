document.getElementById('year').textContent = new Date().getFullYear();

var btn = document.querySelector('.menu-btn');
var links = document.querySelector('.links');
if (btn && links) {
  btn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

var apptDate = document.getElementById('appt-date');
if (apptDate) {
  var d = new Date();
  apptDate.min = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

var booking = document.getElementById('booking');
if (booking) {
  var link = booking.getAttribute('data-src') || '';
  if (/^https:\/\//.test(link)) {
    document.getElementById('booking-frame').src = link;
    booking.classList.add('live');
  }
}

var portal = document.getElementById('portal');
if (portal) {
  var plink = portal.getAttribute('data-link') || '';
  if (/^https:\/\//.test(plink)) {
    document.getElementById('portal-btn').href = plink;
  } else {
    portal.classList.add('pending');
  }
}
