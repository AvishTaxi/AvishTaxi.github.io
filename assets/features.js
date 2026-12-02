/* =====================================================================
   Avish Taxi – FEATURE SWITCHES
   Change true / false below, commit, and GitHub Pages updates the
   live site in about a minute. No other file needs to change.
   ===================================================================== */
window.AVISH_FEATURES = {
  // true  = every WhatsApp button first opens a short booking form that writes the message
  // false = every WhatsApp button opens the WhatsApp chat with Avishka straight away
  bookingForms: false,

  // true  = show the "Plan your ride" trip planner (map, road distance, driving time)
  // false = hide the trip planner everywhere on the site
  tripPlanner: true
};

/* Do not edit below this line */
(function (f, d) {
  d.setAttribute("data-forms", f.bookingForms ? "on" : "off");
  d.setAttribute("data-planner", f.tripPlanner ? "on" : "off");
})(window.AVISH_FEATURES, document.documentElement);
