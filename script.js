const header = document.querySelector(".site-header");
const days = document.querySelectorAll(".day");
const form = document.querySelector(".interest-form");
const formNote = document.querySelector("[data-form-note]");
const filterButtons = document.querySelectorAll(".filter-btn");
const stands = document.querySelectorAll(".stand");
const zoneBlocks = document.querySelectorAll("[data-zone-block]");
const openCount = document.querySelector("[data-open-count]");

const onScroll = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if ("IntersectionObserver" in window && days.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  days.forEach((day) => observer.observe(day));
} else {
  days.forEach((day) => day.classList.add("is-visible"));
}

if (form && formNote) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    formNote.hidden = false;
  });
}

const applyStandFilter = ({ zone = "all" } = {}) => {
  stands.forEach((stand) => {
    stand.hidden = !(zone === "all" || stand.dataset.zone === zone);
  });

  zoneBlocks.forEach((block) => {
    if (zone !== "all" && block.dataset.zoneBlock !== zone) {
      block.hidden = true;
      return;
    }
    const visibleChild = block.querySelector(".stand:not([hidden])");
    block.hidden = !visibleChild;
  });
};

if (filterButtons.length && stands.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));

      if (button.dataset.zone) {
        applyStandFilter({ zone: button.dataset.zone });
      } else {
        applyStandFilter({ zone: "all" });
      }
    });
  });
}

const dayTabs = document.querySelectorAll(".day-tab");
const dayPanels = document.querySelectorAll("[data-day-panel]");

if (dayTabs.length && dayPanels.length) {
  dayTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const day = tab.dataset.day;
      dayTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
      dayPanels.forEach((panel) => {
        const match = panel.dataset.dayPanel === day;
        panel.classList.toggle("is-active", match);
        panel.hidden = !match;
      });
    });
  });
}

document.querySelectorAll("[data-get-ticket]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.alert("Ticket reserved (demo). Free attend — card held; charged only if you no-show. Next: book up to 3 hour slots.");
  });
});

document.querySelectorAll("[data-join], [data-join-stage]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.alert("Slot booked (demo). Ticket holders can book up to 3 hours. Rooms of 60.");
  });
});

document.querySelectorAll("[data-queue], [data-more]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.alert("Demo only — this will open booking or the exhibitor’s info page.");
  });
});

document.querySelectorAll("[data-book-121]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.alert("Demo only — after networking this opens optional longer 1:1 booking.");
  });
});

const forumTabs = document.querySelectorAll(".forum-hour-tab[data-forum]");
const forumPanels = document.querySelectorAll("[data-forum-panel]");

if (forumTabs.length && forumPanels.length) {
  forumTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.forum;
      forumTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
      forumPanels.forEach((panel) => {
        const match = panel.dataset.forumPanel === id;
        panel.classList.toggle("is-active", match);
        panel.hidden = !match;
      });
    });
  });
}
