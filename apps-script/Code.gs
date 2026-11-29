/**
 * Dedham Airport Taxi — booking -> Google Calendar event with driver reminders.
 *
 * Deploy: script.google.com > New project > paste this file >
 * Deploy > New deployment > type "Web app" > Execute as: Me,
 * Who has access: Anyone > copy the /exec URL into VITE_BOOKING_WEBHOOK_URL.
 * Events are created on the calendar of the Google account that deploys it,
 * so deploy it from the account whose phone should get the reminders.
 */
var TIME_ZONE = 'America/New_York';
var SHARED_TOKEN = 'CHANGE-ME'; // must equal VITE_BOOKING_WEBHOOK_TOKEN
var RIDE_MINUTES = 60;          // default event length
// Reminders before pickup, in minutes. Push notification in the Calendar app:
var REMINDER_MINUTES = [24 * 60, 4 * 60]; // 1 day and 4 hours before
// Add 2 * 24 * 60 above for a 2-day reminder too.
// Reminders that ALSO arrive as an email (to the account that deployed this script).
var EMAIL_REMINDER_MINUTES = [4 * 60];

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.token !== SHARED_TOKEN) return out_('forbidden');

    addEvent_(d, d.pickup_date, d.pickup_hour, 'PICKUP');
    if (d.round_trip === 'Yes' && d.return_date && d.return_hour) {
      addEvent_(d, d.return_date, d.return_hour, 'RETURN');
    }
    return out_('ok');
  } catch (err) {
    return out_('error: ' + err);
  }
}

function addEvent_(d, date, hour, kind) {
  var start = parse_(date, hour);
  if (!start) return;
  var end = new Date(start.getTime() + RIDE_MINUTES * 60000);

  var title = kind + ' ' + hour + ' - ' + d.customer_name + ' (' + d.service_type + ')';
  var desc = [
    'Customer: ' + d.customer_name,
    'Phone: ' + d.phone,
    'Email: ' + d.customer_email,
    'From: ' + d.pickup_location,
    'To: ' + d.dropoff_location,
    'Passengers: ' + d.passengers + ' / Suitcases: ' + d.suitcases,
    'Vehicle: ' + d.car_type,
    'Flight: ' + d.flight_number + ' (' + d.airline + ')',
    'Child seat: ' + d.child_seat,
    'Coupon: ' + d.coupon_code,
    'Notes: ' + d.notes
  ].join('\n');

  var event = CalendarApp.getDefaultCalendar().createEvent(title, start, end, {
    location: d.pickup_location,
    description: desc
  });
  event.removeAllReminders();
  REMINDER_MINUTES.forEach(function (m) { event.addPopupReminder(m); });
  EMAIL_REMINDER_MINUTES.forEach(function (m) { event.addEmailReminder(m); });
}

// "2026-11-20" + "18:30" -> Date in the business time zone.
function parse_(date, hour) {
  if (!date || !hour) return null;
  var p = date.split('-'), t = hour.split(':');
  var utcGuess = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], +t[0], +t[1]));
  var offset = Utilities.formatDate(utcGuess, TIME_ZONE, 'Z'); // e.g. -0500
  var sign = offset.charAt(0) === '-' ? -1 : 1;
  var mins = sign * (+offset.substr(1, 2) * 60 + +offset.substr(3, 2));
  return new Date(utcGuess.getTime() - mins * 60000);
}

function out_(msg) {
  return ContentService.createTextOutput(msg);
}
