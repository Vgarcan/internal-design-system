/* Persistent light and dark theme, adapted from Advisory Hub theme.js. */
(function () {
  'use strict';

  var STORAGE_KEY = 'internal-design-system-theme';
  var root = document.documentElement;
  var systemQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function storedTheme() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function preferredTheme() {
    return storedTheme() || (systemQuery && systemQuery.matches ? 'dark' : 'light');
  }

  function updateControls(theme) {
    var isDark = theme === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (control) {
      control.setAttribute('aria-pressed', String(isDark));
      control.setAttribute('aria-label', isDark ? 'Use light mode' : 'Use dark mode');
      var label = control.querySelector('[data-theme-label]');
      if (label) label.textContent = isDark ? 'Light mode' : 'Dark mode';
    });
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (error) {
        // The selected theme still works when storage is unavailable.
      }
    }
    updateControls(theme);
  }

  applyTheme(preferredTheme(), false);

  document.addEventListener('DOMContentLoaded', function () {
    updateControls(root.getAttribute('data-theme'));
    document.querySelectorAll('[data-theme-toggle]').forEach(function (control) {
      control.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next, true);
      });
    });
  });

  if (systemQuery) {
    var followSystem = function () {
      if (!storedTheme()) applyTheme(systemQuery.matches ? 'dark' : 'light', false);
    };
    if (systemQuery.addEventListener) systemQuery.addEventListener('change', followSystem);
    else if (systemQuery.addListener) systemQuery.addListener(followSystem);
  }
}());

