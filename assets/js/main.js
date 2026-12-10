/**
 * Expedite Informatics - Core Client JavaScript Module
 * Lightweight (<10KB), zero-dependency, SafeStorage-resilient script.
 */

(function() {
  'use strict';

  // SafeStorage Wrapper for Safari Private Mode Resiliency
  const SafeStorage = {
    getItem: function(key) {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    },
    setItem: function(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        // Fallback or silent catch
      }
    }
  };

  // High-Performance Theme Toggle Engine
  function initThemeToggle() {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    if (!toggleBtns.length) return;

    toggleBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        SafeStorage.setItem('theme', newTheme);
      });
    });
  }

  // FAQ Accordion Handler
  function initAccordions() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(q => {
      q.addEventListener('click', function() {
        const item = this.parentElement;
        const answer = item.querySelector('.faq-answer');
        if (answer) {
          const isOpen = answer.style.display === 'block';
          answer.style.display = isOpen ? 'none' : 'block';
        }
      });
    });
  }

  // Real-Time Hub Search & Category Filter Engine
  function initHubSearchAndFilter() {
    const searchInput = document.getElementById('hub-search-input');
    const filterPills = document.querySelectorAll('.hub-filter-pills .hub-pill');
    const itemsGrid = document.getElementById('hub-items-grid');
    if (!itemsGrid) return;

    const cards = itemsGrid.querySelectorAll('.hub-card-item');
    if (!cards.length) return;

    let activeCategory = 'all';
    let searchQuery = '';

    let emptyState = document.getElementById('hub-empty-state');
    if (!emptyState) {
      emptyState = document.createElement('div');
      emptyState.id = 'hub-empty-state';
      emptyState.className = 'hub-empty-state';
      emptyState.style.display = 'none';
      emptyState.innerHTML = '<p>No matching specifications or reports found for your filter criteria.</p><button type="button" class="btn btn-pill-outline mt-sm text-sm" id="hub-reset-filter-btn">Reset Filters</button>';
      itemsGrid.appendChild(emptyState);

      const resetBtn = document.getElementById('hub-reset-filter-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function() {
          if (searchInput) searchInput.value = '';
          searchQuery = '';
          activeCategory = 'all';
          filterPills.forEach(p => p.classList.toggle('active', p.getAttribute('data-filter') === 'all'));
          applyFilter();
        });
      }
    }

    function applyFilter() {
      let visibleCount = 0;
      const queryTokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);

      cards.forEach(card => {
        const textData = (card.getAttribute('data-search') || '').toLowerCase();
        const catData = (card.getAttribute('data-category') || '').toLowerCase();

        const matchesQuery = queryTokens.length === 0 || queryTokens.every(tok => textData.includes(tok));
        const matchesCategory = activeCategory === 'all' || catData.includes(activeCategory);

        if (matchesQuery && matchesCategory) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', function() {
        searchQuery = this.value;
        applyFilter();
      });
    }

    if (filterPills.length) {
      filterPills.forEach(pill => {
        pill.addEventListener('click', function() {
          filterPills.forEach(p => p.classList.remove('active'));
          this.classList.add('active');
          activeCategory = this.getAttribute('data-filter') || 'all';
          applyFilter();
        });
      });
    }
  }

  // Interactive Desktop Navigation Dropdowns
  function initDesktopNavDropdowns() {
    const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
    if (!dropdownItems.length) return;

    dropdownItems.forEach(item => {
      const trigger = item.querySelector('.nav-link-btn');
      if (!trigger) return;

      // Click / Touch Toggle for Touch Laptops and Hybrid Devices
      trigger.addEventListener('click', function(e) {
        if (window.innerWidth <= 1140) return; // Handled by mobile drawer
        
        // If clicking on already open dropdown trigger, allow navigation to index link
        if (item.classList.contains('is-open')) {
          return;
        }

        // Otherwise open dropdown and prevent immediate navigation
        e.preventDefault();
        e.stopPropagation();

        dropdownItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('.nav-link-btn');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      });
    });

    // Close any open desktop dropdown on outside click
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.nav-item.has-dropdown')) {
        dropdownItems.forEach(item => {
          item.classList.remove('is-open');
          const btn = item.querySelector('.nav-link-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        dropdownItems.forEach(item => {
          item.classList.remove('is-open');
          const btn = item.querySelector('.nav-link-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  // Mobile Navigation Drawer & Accordion Submenus Engine
  function initMobileNav() {
    const toggleBtn = document.getElementById('nav-hamburger-btn');
    const drawer = document.getElementById('mobile-nav-drawer');
    document.body.classList.remove('mobile-nav-locked');
    if (!toggleBtn || !drawer) return;

    function openNav() {
      toggleBtn.classList.add('is-active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('mobile-nav-locked');
    }

    function closeNav() {
      toggleBtn.classList.remove('is-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('mobile-nav-locked');
    }

    toggleBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = toggleBtn.classList.contains('is-active');
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Mobile Accordion Group Submenu Expand/Collapse
    const accordionToggles = drawer.querySelectorAll('.mobile-accordion-toggle');
    accordionToggles.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const group = this.closest('.mobile-accordion-group');
        if (!group) return;

        const isExpanded = group.classList.contains('is-expanded');
        group.classList.toggle('is-expanded', !isExpanded);
        this.setAttribute('aria-expanded', String(!isExpanded));
      });
    });

    // Close drawer when clicking any destination page link or modal CTA button
    drawer.querySelectorAll('a, .mobile-drawer-btn').forEach(function(el) {
      el.addEventListener('click', function() {
        closeNav();
      });
    });

    // Close on click outside
    document.addEventListener('click', function(e) {
      if (!drawer.contains(e.target) && !toggleBtn.contains(e.target) && toggleBtn.classList.contains('is-active')) {
        closeNav();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && toggleBtn.classList.contains('is-active')) {
        closeNav();
      }
    });

    // Close when window resized to desktop (>1140px)
    window.addEventListener('resize', function() {
      if (window.innerWidth > 1140 && toggleBtn.classList.contains('is-active')) {
        closeNav();
      }
    });
  }

  // Homepage Domain Cluster Tabs (Cleanly toggles All 16 / 4 Domain Clusters)
  function initHomeClusterTabs() {
    const tabBtns = document.querySelectorAll('.home-cluster-tab');
    const grid = document.getElementById('home-services-grid');
    if (!tabBtns.length || !grid) return;

    const cards = grid.querySelectorAll('.home-service-card');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const target = this.getAttribute('data-home-cluster') || 'all';
        tabBtns.forEach(b => {
          b.classList.toggle('active', b === this);
          b.setAttribute('aria-pressed', b === this ? 'true' : 'false');
        });
        cards.forEach(card => {
          const cardCluster = card.getAttribute('data-cluster') || '';
          card.style.display = (target === 'all' || cardCluster === target) ? '' : 'none';
        });
      });
    });
  }

  // Centralized CSP-Safe Action Delegation (Zero inline onclick attributes)
  function initActionDelegation() {
    document.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const ctx = btn.getAttribute('data-context') || '';

      if (action === 'open-lead' && typeof window.openLeadModal === 'function') {
        window.openLeadModal(ctx || 'site-cta');
      } else if (action === 'open-nda' && typeof window.openNDAModal === 'function') {
        window.openNDAModal();
      } else if (action === 'export-profile-pdf' && typeof window.exportCompanyProfilePDF === 'function') {
        window.exportCompanyProfilePDF();
      } else if (action === 'copy-profile-link' && typeof window.copyCompanyProfileLink === 'function') {
        window.copyCompanyProfileLink();
      } else if (action === 'export-tool-pdf' && typeof window.exportToolPDF === 'function') {
        window.exportToolPDF(btn.getAttribute('data-tool') || 'quote');
      } else if (action === 'copy-diag-plan' && typeof window.copyDiagnosticPlan === 'function') {
        window.copyDiagnosticPlan();
      }
    });
  }

  // Dynamic Module Importer reading data-asset-root
  function getAssetRoot() {
    return document.documentElement.getAttribute('data-asset-root') || './assets/';
  }

  // Initialize on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initThemeToggle();
      initDesktopNavDropdowns();
      initMobileNav();
      initAccordions();
      initHubSearchAndFilter();
      initHomeClusterTabs();
      initActionDelegation();
    });
  } else {
    initThemeToggle();
    initDesktopNavDropdowns();
    initMobileNav();
    initAccordions();
    initHubSearchAndFilter();
    initHomeClusterTabs();
    initActionDelegation();
  }

  // Universal Enterprise Currency & Number Formatter
  function formatCurrency(amount, curr) {
    const c = curr || (SafeStorage.getItem('expedite_currency') || 'USD');
    const num = Math.round(Number(amount) || 0);
    if (c === 'INR') {
      return '₹' + num.toLocaleString('en-IN');
    }
    return '$' + num.toLocaleString('en-US');
  }

  function formatINR(amount) {
    return formatCurrency(amount, 'INR');
  }

  function formatUSD(amount) {
    return formatCurrency(amount, 'USD');
  }

  // Expose global namespace helper
  window.ExpediteApp = {
    getAssetRoot: getAssetRoot,
    SafeStorage: SafeStorage,
    formatCurrency: formatCurrency,
    formatINR: formatINR,
    formatUSD: formatUSD
  };
})();
