(function () {
  "use strict";

  const ridesKey = "sledpack-rides-v1";
  const statusKey = "sledpack-ride-status-v1";
  const store = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        showStorageNotice("Your browser storage is unavailable. Changes may not stay after you close this page.");
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        showStorageNotice("Could not save this change in your browser. It will only last for this visit.");
        return false;
      }
    }
  };

  function showStorageNotice(message) {
    const notice = document.getElementById("storage-notice");
    notice.textContent = message;
    notice.hidden = false;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function localDate(value) {
    const parts = value.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function dateLabel(value, options) {
    return localDate(value).toLocaleDateString("en-CA", options || {
      weekday: "short", month: "short", day: "numeric", year: "numeric"
    });
  }

  function makeId() {
    return "community-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  }

  let communityRides = store.get(ridesKey, []);
  let rideStatus = store.get(statusKey, {});
  if (!Array.isArray(communityRides)) communityRides = [];
  if (!rideStatus || typeof rideStatus !== "object" || Array.isArray(rideStatus)) rideStatus = {};
  let allRides = STARTER_RIDES.concat(communityRides);
  const nav = document.getElementById("site-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const regionFilter = document.getElementById("region-filter");
  const rideList = document.getElementById("ride-list");
  const rideEmpty = document.getElementById("ride-empty");
  const form = document.getElementById("ride-form");
  const formMessage = document.getElementById("form-message");
  const detailContainer = document.getElementById("ride-detail");

  function currentSpots(ride) {
    const status = rideStatus[ride.id];
    return status && Number.isInteger(status.spots) ? status.spots : Number(ride.spots);
  }

  function saveRides() {
    store.set(ridesKey, communityRides);
  }

  function saveStatus() {
    store.set(statusKey, rideStatus);
  }

  function fillRegions() {
    REGIONS.forEach(function (region) {
      const filterOption = document.createElement("option");
      filterOption.value = region;
      filterOption.textContent = region;
      regionFilter.append(filterOption);

      const formOption = document.createElement("option");
      formOption.value = region;
      formOption.textContent = region;
      form.elements.region.append(formOption);
    });
  }

  function statusFor(ride) {
    return rideStatus[ride.id] || { joined: false, spots: Number(ride.spots) };
  }

  function rideCard(ride) {
    const spots = currentSpots(ride);
    const isJoined = statusFor(ride).joined;
    const route = "#ride/" + encodeURIComponent(ride.id);
    return '<a class="ride-card" href="' + route + '">' +
      '<div class="ride-card-top"><span class="skill-chip skill-' + escapeHtml(ride.skill.toLowerCase()) + '">' + escapeHtml(ride.skill) + '</span>' +
      '<span class="spots-chip">' + (isJoined ? "You're in" : (spots === 1 ? "1 spot left" : spots + " spots left")) + '</span></div>' +
      '<p class="ride-date">' + escapeHtml(dateLabel(ride.date)) + '</p>' +
      '<h2>' + escapeHtml(ride.title) + '</h2>' +
      '<p class="ride-region">' + escapeHtml(ride.region) + '</p>' +
      '<div class="ride-card-meta"><span><b aria-hidden="true">⌖</b> ' + escapeHtml(ride.distance) + ' km</span><span><b aria-hidden="true">↗</b> ' + escapeHtml(ride.meetingPoint) + '</span></div>' +
      '<div class="ride-card-bottom"><span>Led by <strong>' + escapeHtml(ride.leader) + '</strong></span><span class="rating">★ ' + escapeHtml(ride.rating) + '</span></div>' +
      '<span class="card-arrow" aria-hidden="true">↗</span></a>';
  }

  function renderRideList() {
    const region = regionFilter.value;
    const skill = document.getElementById("skill-filter").value;
    const rides = allRides.filter(function (ride) {
      return (!region || ride.region === region) && (!skill || ride.skill === skill);
    }).sort(function (first, second) {
      return first.date.localeCompare(second.date);
    });
    rideList.innerHTML = rides.map(rideCard).join("");
    rideEmpty.hidden = rides.length > 0;
    document.getElementById("ride-count").textContent = rides.length + (rides.length === 1 ? " ride" : " rides");
  }

  function renderDetail(rideId) {
    const ride = allRides.find(function (item) { return item.id === rideId; });
    if (!ride) {
      detailContainer.innerHTML = '<div class="not-found"><p class="eyebrow">Ride not found</p><h1>That ride isn’t here.</h1><p>It may have been removed from this browser.</p><a class="button button-primary" href="#find">Back to rides</a></div>';
      return;
    }
    const status = statusFor(ride);
    const spots = currentSpots(ride);
    const stops = Array.isArray(ride.stops) ? ride.stops : [];
    const routeStops = [ride.meetingPoint].concat(stops, [ride.meetingPoint]);
    const routeMarkup = routeStops.map(function (stop, index) {
      return '<li><span class="route-node">' + (index === 0 ? "A" : (index === routeStops.length - 1 ? "↩" : String(index))) + '</span><span>' + escapeHtml(stop) + '</span></li>';
    }).join("");
    const riders = [ride.leader].concat(Array.isArray(ride.joined) ? ride.joined : []);
    if (status.joined) riders.push("You");
    const ridersMarkup = riders.map(function (rider, index) {
      return '<li><span class="avatar-dot">' + escapeHtml(String(rider).slice(0, 1).toUpperCase()) + '</span><span>' + escapeHtml(rider) + '</span>' +
        (index === 0 ? '<small>Ride leader</small>' : "") + '</li>';
    }).join("");
    detailContainer.innerHTML =
      '<a class="back-link" href="#find">← All rides</a>' +
      '<div class="detail-heading"><div><p class="eyebrow">' + escapeHtml(ride.region) + ' · ' + escapeHtml(dateLabel(ride.date)) + '</p><h1>' + escapeHtml(ride.title) + '</h1><p class="detail-leader">Led by <strong>' + escapeHtml(ride.leader) + '</strong> <span class="rating">★ ' + escapeHtml(ride.rating) + '</span></p></div>' +
      '<span class="skill-chip skill-' + escapeHtml(ride.skill.toLowerCase()) + '">' + escapeHtml(ride.skill) + '</span></div>' +
      '<div class="detail-layout"><div class="detail-main">' +
      '<section class="detail-card"><div class="detail-facts"><div><span>Distance</span><strong>' + escapeHtml(ride.distance) + ' km</strong></div><div><span>Spots left</span><strong>' + spots + '</strong></div><div><span>Meet at</span><strong>' + escapeHtml(ride.meetingPoint) + '</strong></div></div>' +
      '<h2>Route plan</h2><ol class="route-list">' + routeMarkup + '</ol>' +
      (ride.notes ? '<div class="ride-notes"><h3>Ride notes</h3><p>' + escapeHtml(ride.notes) + '</p></div>' : '') + '</section>' +
      '<section class="detail-card joined-card"><div class="joined-heading"><div><p class="eyebrow">The crew</p><h2>Who’s joined</h2></div><span>' + riders.length + ' ' + (riders.length === 1 ? "rider" : "riders") + '</span></div><ul class="joined-list">' + ridersMarkup + '</ul></section>' +
      '</div><aside class="join-card"><p class="eyebrow">Your next ride</p><h2>' + (status.joined ? "You’re on the list." : "Ready to ride?") + '</h2><p>' + (status.joined ? "Your place is saved in this browser." : "Join this group and make the plan together.") + '</p>' +
      '<button class="button button-primary join-button" type="button" data-action="' + (status.joined ? "leave" : "join") + '" data-ride-id="' + escapeHtml(ride.id) + '"' + (!status.joined && spots <= 0 ? " disabled" : "") + '>' +
      (status.joined ? "Leave ride" : (spots <= 0 ? "Ride is full" : "Join this ride")) + '</button>' +
      '<span class="join-footnote">' + (status.joined ? "You can rejoin while there are spots." : spots + (spots === 1 ? " spot left" : " spots left")) + '</span></aside></div>';
  }

  function changePage() {
    const hash = window.location.hash.slice(1) || "home";
    const detailMatch = hash.match(/^ride\/(.+)$/);
    const pageName = detailMatch ? "detail" : (["home", "find", "post", "network", "business"].indexOf(hash) >= 0 ? hash : "home");
    document.querySelectorAll("[data-page]").forEach(function (page) {
      page.hidden = page.dataset.page !== pageName;
    });
    document.querySelectorAll("[data-page-link]").forEach(function (link) {
      const activePage = pageName === "detail" ? "find" : pageName;
      if (link.dataset.pageLink === activePage) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (detailMatch) {
      let rideId;
      try {
        rideId = decodeURIComponent(detailMatch[1]);
      } catch (error) {
        rideId = "";
      }
      renderDetail(rideId);
      document.title = "Ride details | Sledpack";
    } else {
      document.title = pageName === "home" ? "Sledpack | Find your next ride" : pageName.charAt(0).toUpperCase() + pageName.slice(1) + " | Sledpack";
    }
    nav.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    window.scrollTo(0, 0);
  }

  function estimate(riders) {
    const posted = Math.round(riders * 0.06);
    const matches = Math.round(posted / 3);
    return {
      posted: posted,
      matches: matches,
      chance: Math.round((1 - Math.pow(0.65, matches)) * 100),
      group: Math.min(8, 2 + riders / 80)
    };
  }

  function renderNetwork(riders) {
    const result = estimate(riders);
    document.getElementById("slider-value").textContent = riders;
    document.getElementById("posted-value").textContent = result.posted;
    document.getElementById("skill-value").textContent = result.matches;
    document.getElementById("chance-value").textContent = result.chance + "%";
    document.getElementById("group-value").innerHTML = result.group.toFixed(1) + ' <small>riders</small>';
    document.getElementById("posted-bar").style.width = Math.min(100, result.posted / 36 * 100) + "%";
    document.getElementById("skill-bar").style.width = Math.min(100, result.matches / 12 * 100) + "%";
    document.getElementById("chance-bar").style.width = result.chance + "%";
  }

  function renderComparisons() {
    const cards = [{ riders: 25, title: "Small region" }, { riders: 400, title: "Big region" }];
    document.getElementById("comparison-cards").innerHTML = cards.map(function (card) {
      const result = estimate(card.riders);
      return '<article class="compare-card"><div class="compare-top"><h3>' + card.title + '</h3><strong>' + card.riders + '<small> riders</small></strong></div>' +
        '<div class="compare-metric"><span>Weekend rides</span><strong>' + result.posted + '</strong></div>' +
        '<div class="compare-meter"><span style="width:' + Math.min(100, result.posted / 36 * 100) + '%"></span></div>' +
        '<div class="compare-metric"><span>At your level</span><strong>' + result.matches + '</strong></div>' +
        '<div class="compare-meter"><span style="width:' + Math.min(100, result.matches / 12 * 100) + '%"></span></div>' +
        '<div class="compare-bottom"><span>Chance of a fit</span><strong>' + result.chance + '%</strong></div></article>';
    }).join("");
  }

  function renderBusinessDashboard() {
    const max = Math.max.apply(null, BUSINESS_SAMPLE.weeks.map(function (week) { return week.value; }));
    const total = BUSINESS_SAMPLE.weeks.reduce(function (sum, week) { return sum + week.value; }, 0);
    document.getElementById("chart-total").textContent = total;
    document.getElementById("weekly-chart").innerHTML = BUSINESS_SAMPLE.weeks.map(function (week, index) {
      return '<div class="chart-column" title="' + week.month + ', week ' + (index % 4 + 1) + ': ' + week.value + ' riders">' +
        '<span class="column-value">' + week.value + '</span><span class="column-bar" style="height:' + (week.value / max * 100) + '%"></span><span class="column-label">' + week.label + '</span></div>';
    }).join("");
    document.getElementById("busy-days").innerHTML = BUSINESS_SAMPLE.busyDays.map(function (day) {
      return '<li><span>' + escapeHtml(day.name) + '</span><strong>' + escapeHtml(day.share) + '</strong></li>';
    }).join("");
    document.getElementById("top-routes").innerHTML = BUSINESS_SAMPLE.routes.map(function (route) {
      return '<li><span>' + escapeHtml(route.name) + '</span><small>' + escapeHtml(route.region) + '</small></li>';
    }).join("");
  }

  menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    nav.classList.toggle("nav-open", !isOpen);
  });

  regionFilter.addEventListener("change", renderRideList);
  document.getElementById("skill-filter").addEventListener("change", renderRideList);
  window.addEventListener("hashchange", changePage);

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const ride = allRides.find(function (item) { return item.id === button.dataset.rideId; });
    if (!ride) return;
    const current = statusFor(ride);
    if (button.dataset.action === "join" && !current.joined && current.spots > 0) {
      rideStatus[ride.id] = { joined: true, spots: current.spots - 1 };
      saveStatus();
    } else if (button.dataset.action === "leave" && current.joined) {
      rideStatus[ride.id] = { joined: false, spots: current.spots + 1 };
      saveStatus();
    }
    renderDetail(ride.id);
    renderRideList();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "";
    const values = new FormData(form);
    const requiredNames = ["title", "region", "date", "meetingPoint", "distance", "skill", "spots", "leader"];
    const hasMissing = requiredNames.some(function (name) { return !String(values.get(name) || "").trim(); });
    if (hasMissing) {
      formMessage.textContent = "Please complete all required fields.";
      return;
    }
    const distance = Number(values.get("distance"));
    const spots = Number(values.get("spots"));
    if (!Number.isInteger(distance) || distance < 1 || distance > 500 || !Number.isInteger(spots) || spots < 2 || spots > 10) {
      formMessage.textContent = "Enter a whole-number distance from 1 to 500 km and choose 2–10 spots.";
      return;
    }
    const stops = String(values.get("stops") || "").split(",").map(function (stop) {
      return stop.trim();
    }).filter(Boolean);
    const ride = {
      id: makeId(),
      title: String(values.get("title")).trim(),
      date: String(values.get("date")),
      region: String(values.get("region")),
      meetingPoint: String(values.get("meetingPoint")).trim(),
      distance: distance,
      skill: String(values.get("skill")),
      spots: spots,
      leader: String(values.get("leader")).trim(),
      rating: "New",
      stops: stops,
      notes: String(values.get("notes") || "").trim(),
      joined: []
    };
    communityRides.push(ride);
    allRides = STARTER_RIDES.concat(communityRides);
    saveRides();
    form.reset();
    window.location.hash = "ride/" + encodeURIComponent(ride.id);
  });

  document.getElementById("rider-slider").addEventListener("input", function (event) {
    renderNetwork(Number(event.target.value));
  });

  fillRegions();
  renderRideList();
  renderNetwork(Number(document.getElementById("rider-slider").value));
  renderComparisons();
  renderBusinessDashboard();
  changePage();
})();
