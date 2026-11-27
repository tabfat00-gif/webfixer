/* WebFixer - small, dependency-free enhancements */

(function () {
  "use strict";

  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* Mobile navigation */
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  function setNav(open) {
    if (!navToggle || !primaryNav) return;

    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    primaryNav.classList.toggle("is-open", open);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNav(!isOpen);
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });

    document.addEventListener("click", function (event) {
      if (header && !header.contains(event.target)) setNav(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setNav(false);
    });
  }

  /* Highlight the section currently in view */
  if ("IntersectionObserver" in window && primaryNav) {
    const navLinks = Array.from(primaryNav.querySelectorAll('a[href^="#"]'));
    const observedSections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });

    observedSections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* Contact form: validates locally, then prepares an email for the visitor's mail app */
  const contactEmail = "bexosit@gmail.com";
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const briefOutput = document.getElementById("brief-output");
  const briefText = document.getElementById("brief-text");
  const emailBrief = document.getElementById("email-brief");
  const copyButton = document.getElementById("copy-brief");
  const fields = Array.from(form.querySelectorAll("[data-validate]"));

  function getError(input) {
    const value = input.value.trim();

    switch (input.id) {
      case "name":
        if (!value) return "Please enter your name.";
        if (value.length < 2) return "Please use at least 2 characters.";
        return "";

      case "email":
        if (!value) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
        return "";

      case "website":
        if (!value) return "";
        try {
          const candidate = /^https?:\/\//i.test(value) ? value : "https://" + value;
          const url = new URL(candidate);
          if (!url.hostname.includes(".")) return "Please enter a valid website address.";
        } catch (error) {
          return "Please enter a valid website address.";
        }
        return "";

      case "service":
        if (!value) return "Please choose a service, or select Not sure yet.";
        return "";

      case "message":
        if (!value) return "Please describe the issue.";
        if (value.length < 20) return "Please add at least 20 characters so we can understand the issue.";
        return "";

      default:
        return "";
    }
  }

  function showError(input, message) {
    const error = document.getElementById(input.id + "-error");
    if (error) error.textContent = message;

    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }

    return !message;
  }

  function clearResult() {
    if (status) {
      status.hidden = true;
      status.textContent = "";
    }
    if (briefOutput) briefOutput.hidden = true;
    if (emailBrief) emailBrief.href = "mailto:" + contactEmail;
  }

  fields.forEach(function (input) {
    input.addEventListener("blur", function () {
      showError(input, getError(input));
    });

    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") {
        showError(input, getError(input));
      }
      clearResult();
    });

    input.addEventListener("change", function () {
      showError(input, getError(input));
      clearResult();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach(function (input) {
      const isValid = showError(input, getError(input));
      if (!isValid && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      clearResult();
      if (status) {
        status.hidden = false;
        status.textContent = "Please correct the highlighted fields. Nothing was sent.";
      }
      firstInvalid.focus();
      return;
    }

    const values = {};
    fields.forEach(function (input) {
      values[input.name] = input.value.trim();
    });

    const website = values.website
      ? (/^https?:\/\//i.test(values.website) ? values.website : "https://" + values.website)
      : "Not provided";
    const name = values.name.replace(/\s+/g, " ");

    const subject = "Website support request: " + values.service + " - " + name;
    const body = [
      "Hello WebFixer,",
      "",
      "I would like to request help with a website fix or improvement. Here are the details:",
      "",
      "Name: " + values.name,
      "Email: " + values.email,
      "Website URL: " + website,
      "Service requested: " + values.service,
      "",
      "Issue description:",
      values.message,
      "",
      "Please share the scope and a quote before any work begins.",
      "",
      "Kind regards,",
      values.name
    ].join("\n");

    if (briefText) briefText.value = body;

    const mailto = "mailto:" + contactEmail +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    if (emailBrief) emailBrief.href = mailto;
    if (briefOutput) briefOutput.hidden = false;

    if (status) {
      status.hidden = false;
      status.textContent = "Your email is ready. Click \"Open in email app\" to open your email application " +
        "with the message prepared. Review it and press Send there; nothing is sent automatically from this page.";
      if (mailto.length > 1800) {
        status.textContent += " If your email application does not open the full message, use Copy brief instead.";
      }
    }
  });

  function copyWithFallback() {
    if (!briefText) return false;

    briefText.focus();
    briefText.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    if (copied && window.getSelection) {
      window.getSelection().removeAllRanges();
    }

    return copied;
  }

  if (copyButton && briefText) {
    copyButton.addEventListener("click", async function () {
      const originalLabel = copyButton.textContent;
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(briefText.value);
          copied = true;
        } catch (error) {
          copied = false;
        }
      }

      if (!copied) copied = copyWithFallback();

      copyButton.textContent = copied ? "Copied" : "Select the text to copy";
      if (copied) {
        window.setTimeout(function () {
          copyButton.textContent = originalLabel;
        }, 2000);
      }
    });
  }
})();
