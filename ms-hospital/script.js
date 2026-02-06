function showOnMap(location) {
  const map = document.getElementById("map");
  const base = "https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=";
  map.src = base + encodeURIComponent(location + ", India");
}
function showOnMap(location) {
  const map = document.getElementById("map");
  const locations = {
    "New Delhi": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83924101838!2d77.06889754728234!3d28.52728034244061",
    "Kolkata": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.529154124764!2d88.36389551504807!3d22.572646485168875",
    "Jaipur": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.9358269028164!2d75.78727031504492!3d26.91243398313866",
    "Mumbai": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160993088!2d72.74110140000001!3d19.0821978",
    "Nagpur": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.389958397969!2d79.08815401501286!3d21.14580008593062",
    "Hyderabad": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.361246374907!2d78.47471681487668!3d17.38504408804868",
    "Chennai": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233667.8223925293!2d80.06892560000001!3d13.0474878"
  };
  map.src = locations[location];
}
//"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83924101838!2d77.06889754728234!3d28.52728034244061"