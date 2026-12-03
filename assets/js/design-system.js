/* Framework-independent progressive behaviours for documented components. */
(function () {
  'use strict';

  var lastDialogOpener = null;
  var reduceMotion = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function copyText(value, button) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(value).then(function () {
      var original = button.textContent;
      button.textContent = 'Copied';
      window.setTimeout(function () { button.textContent = original; }, 1400);
    });
  }

  function closeMenusExcept(keep) {
    document.querySelectorAll('details.app-menu[open]').forEach(function (menu) {
      if (menu !== keep) menu.open = false;
    });
  }

  function showToast(message, tone) {
    var region = document.getElementById('toastRegion');
    if (!region) return;
    var toast = document.createElement('div');
    toast.className = 'toast' + (tone ? ' ' + tone : '');
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(function () { toast.remove(); }, 3600);
  }

  function setTab(tab, focus) {
    var tablist = tab.closest('[role="tablist"]');
    if (!tablist) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var owner = tablist.closest('[data-tabs]');
    tabs.forEach(function (candidate) {
      var selected = candidate === tab;
      candidate.setAttribute('aria-selected', String(selected));
      candidate.tabIndex = selected ? 0 : -1;
      var panel = owner && owner.querySelector('#' + candidate.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !selected;
        panel.classList.toggle('active', selected);
      }
    });
    if (focus) tab.focus();
  }

  function initialiseTabs() {
    document.querySelectorAll('[data-tabs] [role="tablist"]').forEach(function (tablist) {
      var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () { setTab(tab, false); });
        tab.addEventListener('keydown', function (event) {
          var next = null;
          if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
          if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
          if (event.key === 'Home') next = tabs[0];
          if (event.key === 'End') next = tabs[tabs.length - 1];
          if (next) {
            event.preventDefault();
            setTab(next, true);
          }
        });
      });
    });
  }

  function dismissMessage(message) {
    if (reduceMotion) {
      message.remove();
      return;
    }
    message.classList.add('is-leaving');
    window.setTimeout(function () { message.remove(); }, 280);
  }

  function initialiseMessages() {
    document.querySelectorAll('.messages .message').forEach(function (message) {
      if (!message.querySelector('.message-dismiss')) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'message-dismiss';
        button.setAttribute('aria-label', 'Dismiss this message');
        button.setAttribute('data-message-dismiss', '');
        button.textContent = '×';
        message.appendChild(button);
      }

      if (message.classList.contains('warning') || message.classList.contains('error')) return;
      var timer = null;
      var start = function () {
        timer = window.setTimeout(function () { dismissMessage(message); }, 5000);
      };
      var stop = function () {
        if (timer !== null) window.clearTimeout(timer);
        timer = null;
      };
      message.addEventListener('mouseenter', stop);
      message.addEventListener('mouseleave', start);
      message.addEventListener('focusin', stop);
      start();
    });
  }

  document.addEventListener('click', function (event) {
    var menu = event.target.closest('details.app-menu');
    closeMenusExcept(menu);

    var copyValueButton = event.target.closest('[data-copy-value]');
    if (copyValueButton) copyText(copyValueButton.getAttribute('data-copy-value'), copyValueButton);

    var copyTargetButton = event.target.closest('[data-copy-target]');
    if (copyTargetButton) {
      var target = document.getElementById(copyTargetButton.getAttribute('data-copy-target'));
      if (target) copyText(target.textContent, copyTargetButton);
    }

    var toastButton = event.target.closest('[data-toast-demo]');
    if (toastButton) showToast(
      toastButton.getAttribute('data-toast-message') || 'Example notification',
      toastButton.getAttribute('data-toast-tone') || ''
    );

    var dialogButton = event.target.closest('[data-dialog-open]');
    if (dialogButton) {
      var dialog = document.getElementById(dialogButton.getAttribute('data-dialog-open'));
      if (dialog && dialog.showModal) {
        lastDialogOpener = dialogButton;
        dialog.showModal();
      }
    }

    var dialogClose = event.target.closest('[data-dialog-close]');
    if (dialogClose) {
      var openDialog = dialogClose.closest('dialog');
      if (openDialog) openDialog.close();
    }

    var dismiss = event.target.closest('[data-message-dismiss]');
    if (dismiss) {
      var message = dismiss.closest('.message');
      if (message) dismissMessage(message);
    }
  });

  document.addEventListener('pointerdown', function (event) {
    closeMenusExcept(event.target.closest('details.app-menu'));
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var menu = document.querySelector('details.app-menu[open]');
    if (menu) {
      menu.open = false;
      var summary = menu.querySelector('summary');
      if (summary) summary.focus();
    }
  });

  document.addEventListener('close', function (event) {
    if (event.target.tagName === 'DIALOG' && lastDialogOpener) {
      lastDialogOpener.focus();
      lastDialogOpener = null;
    }
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    initialiseTabs();
    initialiseMessages();
  });

  window.InternalDesignSystem = {
    toast: showToast
  };
}());

