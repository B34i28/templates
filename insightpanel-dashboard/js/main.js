/**
 * InsightPanel - Main Application JS
 * Handles Sidebar states, Theme switching, Table sorting/search, dropdowns, and modals.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Init Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Active Navigation Link Styling based on current path
  highlightActiveNavLink();

  // Sidebar Toggles
  initSidebar();

  // Theme Management
  initThemeEngine();

  // Dropdown Handlers (Profile, Notifications, Date Pickers)
  initDropdowns();

  // Table Sort and Filter Logic
  initTables();

  // Settings Page Interactions (Form Mock, Danger Modal)
  initSettingsPage();

  // Animate progress bars for top products and geographic stats
  animateProgressBars();
});

/**
 * Highlights active sidebar link
 */
function highlightActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    // Check if the link's href is part of the current path
    const href = link.getAttribute('href');
    if (href) {
      const pageName = href.substring(href.lastIndexOf('/') + 1);
      const pathName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
      
      // Handle empty path / index.html default
      if ((pathName === '' && pageName === 'index.html') || (pathName === pageName)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

/**
 * Sidebar Toggle and Collapse States (Preserves collapsed state in localStorage)
 */
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const sidebarToggle = document.querySelector('.sidebar-toggle-btn');
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  
  // Create mobile overlay if it doesn't exist
  let overlay = document.querySelector('.sidebar-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
  }

  // Load Saved Sidebar State (Desktop only)
  if (window.innerWidth >= 768) {
    const isCollapsed = localStorage.getItem('sidebar-collapsed') === 'true';
    if (isCollapsed && sidebar) {
      sidebar.classList.add('collapsed');
    }
  }

  // Toggle Collapse on Desktop
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('collapsed');
      const isCollapsed = sidebar.classList.contains('collapsed');
      localStorage.setItem('sidebar-collapsed', isCollapsed);
      
      // Trigger canvas resize event for Chart.js redrawing
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 300);
    });
  }

  // Toggle Drawer on Mobile
  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('mobile-open');
      overlay.classList.toggle('show');
    });
  }

  // Close Mobile Menu on Overlay click
  if (overlay && sidebar) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('mobile-open');
      overlay.classList.remove('show');
    });
  }
}

/**
 * Theme Engine (Light / Dark / System preference syncing)
 */
function initThemeEngine() {
  const getStoredTheme = () => localStorage.getItem('theme') || 'system';
  const setStoredTheme = (theme) => localStorage.setItem('theme', theme);

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else if (theme === 'light') {
      document.body.classList.remove('dark-mode');
    } else {
      // System Theme logic
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (systemDark) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
    }
  };

  // Sync System Scheme changes when active
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getStoredTheme() === 'system') {
      applyTheme('system');
    }
  });

  // Initial application
  const initialTheme = getStoredTheme();
  applyTheme(initialTheme);

  // Sync Quick Theme button in Navbar if exists
  const navThemeToggle = document.getElementById('navbar-theme-toggle');
  if (navThemeToggle) {
    navThemeToggle.addEventListener('click', () => {
      const isCurrentlyDark = document.body.classList.contains('dark-mode');
      const nextTheme = isCurrentlyDark ? 'light' : 'dark';
      setStoredTheme(nextTheme);
      applyTheme(nextTheme);
      showToast(`Switched to ${nextTheme} mode`, 'success');
      
      // Update quick toggle icon
      updateNavbarThemeIcon(!isCurrentlyDark);
      
      // If we are on settings page, update radios
      syncSettingsRadios(nextTheme);
    });

    // Update quick toggle icon initially
    updateNavbarThemeIcon(document.body.classList.contains('dark-mode'));
  }

  // Handle Settings page radio inputs
  const themeRadios = document.querySelectorAll('input[name="theme-preference"]');
  if (themeRadios.length > 0) {
    // Select current preference
    themeRadios.forEach(radio => {
      if (radio.value === initialTheme) {
        radio.checked = true;
      }
      
      radio.addEventListener('change', (e) => {
        const theme = e.target.value;
        setStoredTheme(theme);
        applyTheme(theme);
        showToast(`Theme preference updated to: ${theme.toUpperCase()}`, 'success');

        // Update nav quick toggle icon
        updateNavbarThemeIcon(document.body.classList.contains('dark-mode'));
      });
    });
  }
}

function updateNavbarThemeIcon(isDark) {
  const iconSpan = document.getElementById('navbar-theme-toggle');
  if (iconSpan) {
    iconSpan.innerHTML = isDark 
      ? '<i data-lucide="sun"></i>' 
      : '<i data-lucide="moon"></i>';
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }
}

function syncSettingsRadios(theme) {
  const themeRadios = document.querySelectorAll('input[name="theme-preference"]');
  themeRadios.forEach(radio => {
    if (radio.value === theme) {
      radio.checked = true;
    }
  });
}

/**
 * Dropdown Menu Handlers
 */
function initDropdowns() {
  const dropdownButtons = document.querySelectorAll('[data-dropdown-trigger]');
  
  dropdownButtons.forEach(button => {
    const targetId = button.getAttribute('data-dropdown-trigger');
    const dropdown = document.getElementById(targetId);
    
    if (dropdown) {
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Close other open dropdowns first
        document.querySelectorAll('.dropdown-menu, .custom-dropdown-options').forEach(el => {
          if (el !== dropdown) el.classList.remove('show');
        });
        
        dropdown.classList.toggle('show');
      });
    }
  });

  // Close dropdowns on clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-menu') && 
        !e.target.closest('[data-dropdown-trigger]') &&
        !e.target.closest('.custom-dropdown-options')) {
      document.querySelectorAll('.dropdown-menu, .custom-dropdown-options').forEach(el => {
        el.classList.remove('show');
      });
    }
  });

  // Custom Date Picker options (Analytics page)
  const dateOptions = document.querySelectorAll('.custom-option');
  const dateTriggerText = document.querySelector('.custom-select-trigger span');
  
  if (dateOptions.length > 0 && dateTriggerText) {
    dateOptions.forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Remove selection from all
        dateOptions.forEach(opt => opt.classList.remove('selected'));
        // Select clicked
        option.classList.add('selected');
        
        const value = option.getAttribute('data-value');
        const text = option.textContent.trim();
        
        dateTriggerText.textContent = text;
        document.getElementById('date-range-dropdown').classList.remove('show');
        
        showToast(`Date range filtered: ${text}`, 'success');

        // Optional custom range simulation
        if (value === 'custom') {
          showToast("Simulating Custom Date Picker dialogue.", "info");
        }
      });
    });
  }
}

/**
 * Table client-side search, categories filter, and sorting
 */
function initTables() {
  // Sorting System
  const sortableHeaders = document.querySelectorAll('.table-custom th.sortable');
  
  sortableHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const table = header.closest('table');
      const tbody = table.querySelector('tbody');
      const rows = Array.from(tbody.querySelectorAll('tr'));
      const colIndex = Array.from(header.parentNode.children).indexOf(header);
      const isAsc = !header.classList.contains('sort-asc');
      
      // Clear sorting directions from other columns
      header.parentNode.querySelectorAll('th').forEach(th => {
        th.classList.remove('sort-asc', 'sort-desc');
        const icon = th.querySelector('.table-sort-icon');
        if (icon) icon.innerHTML = '<i data-lucide="chevrons-up-down" style="width: 14px; height: 14px"></i>';
      });

      // Update current classes
      header.classList.toggle('sort-asc', isAsc);
      header.classList.toggle('sort-desc', !isAsc);
      
      const sortIcon = header.querySelector('.table-sort-icon');
      if (sortIcon) {
        sortIcon.innerHTML = isAsc 
          ? '<i data-lucide="chevron-up" style="width: 14px; height: 14px"></i>' 
          : '<i data-lucide="chevron-down" style="width: 14px; height: 14px"></i>';
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }

      // Sort rows
      const sortedRows = rows.sort((rowA, rowB) => {
        const cellA = rowA.children[colIndex].textContent.trim();
        const cellB = rowB.children[colIndex].textContent.trim();
        
        // Parse helpers
        const isNumA = !isNaN(cellA.replace(/[$,%]/g, '')) && cellA !== '';
        const isNumB = !isNaN(cellB.replace(/[$,%]/g, '')) && cellB !== '';

        if (isNumA && isNumB) {
          const valA = parseFloat(cellA.replace(/[$,%]/g, ''));
          const valB = parseFloat(cellB.replace(/[$,%]/g, ''));
          return isAsc ? valA - valB : valB - valA;
        }

        // Try date parse (e.g. May 19, 2026 or 2026-05-19)
        const dateA = Date.parse(cellA);
        const dateB = Date.parse(cellB);
        if (!isNaN(dateA) && !isNaN(dateB)) {
          return isAsc ? dateA - dateB : dateB - dateA;
        }

        // String comparison
        return isAsc 
          ? cellA.localeCompare(cellB, undefined, { numeric: true, sensitivity: 'base' })
          : cellB.localeCompare(cellA, undefined, { numeric: true, sensitivity: 'base' });
      });

      // Clear existing body elements and append sorted rows
      while (tbody.firstChild) {
        tbody.removeChild(tbody.firstChild);
      }
      tbody.append(...sortedRows);
    });
  });

  // Live Filtering / Search System
  const searchInputs = document.querySelectorAll('.table-search-input, #global-navbar-search');
  searchInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      
      // Determine what table to search. 
      // If it is navbar search, search the dominant table on current page
      let targetTable;
      if (input.id === 'global-navbar-search') {
        targetTable = document.querySelector('.table-custom');
      } else {
        const parentCard = input.closest('.card');
        if (parentCard) targetTable = parentCard.querySelector('.table-custom');
      }

      if (!targetTable) return;
      const rows = targetTable.querySelectorAll('tbody tr');
      
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  // Table Filter Dropdown Select (Category filter)
  const categoryFilters = document.querySelectorAll('.table-filter-select');
  categoryFilters.forEach(select => {
    select.addEventListener('change', (e) => {
      const filterValue = e.target.value.toLowerCase();
      const targetTable = select.closest('.card').querySelector('.table-custom');
      if (!targetTable) return;
      const rows = targetTable.querySelectorAll('tbody tr');

      rows.forEach(row => {
        // Assume badges describe state, search all badge content in row
        const statusBadge = row.querySelector('.badge');
        if (!statusBadge) return;
        const statusText = statusBadge.textContent.toLowerCase().trim();

        if (filterValue === 'all' || statusText === filterValue) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
      showToast(`Table filtered: ${e.target.value.toUpperCase()}`, 'success');
    });
  });
}

/**
 * Settings UI Page features (photo upload mockup, switches, modals)
 */
function initSettingsPage() {
  // Upload Profile Avatar Simulation
  const fileInput = document.getElementById('avatar-file-input');
  const uploadBtn = document.getElementById('avatar-upload-btn');
  const avatarPreview = document.getElementById('avatar-preview-img');

  if (uploadBtn && fileInput) {
    uploadBtn.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (avatarPreview) {
              avatarPreview.src = event.target.result;
              // Sync standard smaller navbar avatars
              document.querySelectorAll('.profile-trigger-avatar, .sidebar-user-avatar').forEach(img => {
                img.src = event.target.result;
              });
              showToast("Profile avatar uploaded successfully", "success");
            }
          };
          reader.readAsDataURL(file);
        } else {
          showToast("Unsupported file type. Please select an image.", "danger");
        }
      }
    });
  }

  // Profile Form Submit mock
  const profileForm = document.getElementById('profile-settings-form');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('profile-name').value;
      
      // Update sidebar username
      const sidebarName = document.querySelector('.sidebar-user-name');
      const navbarName = document.querySelector('.profile-trigger-name');
      if (sidebarName) sidebarName.textContent = nameInput;
      if (navbarName) navbarName.textContent = nameInput;

      showToast("Profile settings saved successfully", "success");
    });
  }

  // Danger modal confirmation system
  const openModalBtn = document.getElementById('delete-account-btn');
  const deleteModal = document.getElementById('delete-modal');
  const cancelModalBtn = document.getElementById('cancel-delete-btn');
  const confirmDeleteBtn = document.getElementById('confirm-delete-btn');

  if (openModalBtn && deleteModal) {
    openModalBtn.addEventListener('click', () => {
      deleteModal.classList.add('show');
    });

    const closeModal = () => {
      deleteModal.classList.remove('show');
    };

    if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);
    
    // Close on overlay clicking
    deleteModal.addEventListener('click', (e) => {
      if (e.target === deleteModal) {
        closeModal();
      }
    });

    if (confirmDeleteBtn) {
      confirmDeleteBtn.addEventListener('click', () => {
        closeModal();
        showToast("Account deletion requested. This action is irreversible.", "danger");
      });
    }
  }

  // Push notifications Switch handler mock
  const toggles = document.querySelectorAll('.switch input');
  toggles.forEach(toggle => {
    toggle.addEventListener('change', () => {
      const optionTitle = toggle.closest('.toggle-setting-row').querySelector('.toggle-setting-title').textContent;
      const state = toggle.checked ? "ENABLED" : "DISABLED";
      showToast(`${optionTitle} set to ${state}`, 'success');
    });
  });
}

/**
 * Animated Progress bar helper for visual aesthetics
 */
function animateProgressBars() {
  const bars = document.querySelectorAll('.product-bar, .geo-bar-inner');
  
  // Trigger animations with slight delay for dramatic entry effect
  setTimeout(() => {
    bars.forEach(bar => {
      const progress = bar.getAttribute('data-progress');
      if (progress) {
        bar.style.width = progress + '%';
      }
    });
  }, 150);
}

/**
 * Toast Notification system helper
 * @param {string} message - Message to display
 * @param {string} type - 'success', 'danger', 'info'
 */
function showToast(message, type = 'success') {
  // Create toast container if not exists
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  // Custom icons based on toast state
  let iconHtml = '<i data-lucide="check-circle" style="width: 18px; height: 18px; color: var(--success);"></i>';
  if (type === 'danger') {
    iconHtml = '<i data-lucide="alert-triangle" style="width: 18px; height: 18px; color: var(--danger);"></i>';
  } else if (type === 'info') {
    iconHtml = '<i data-lucide="info" style="width: 18px; height: 18px; color: var(--info);"></i>';
  }

  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      ${iconHtml}
      <span>${message}</span>
    </div>
    <button class="toast-close-btn" style="color: var(--text-muted); display:flex; align-items:center;">
      <i data-lucide="x" style="width: 14px; height: 14px;"></i>
    </button>
  `;

  container.appendChild(toast);
  
  // Re-run lucide for newly added markup
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Close toast trigger
  toast.querySelector('.toast-close-btn').addEventListener('click', () => {
    toast.style.animation = 'none';
    toast.style.transition = 'opacity 0.2s';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 200);
  });

  // Auto remove toast
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'none';
      toast.style.transition = 'opacity 0.3s, transform 0.3s';
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(40px)';
      setTimeout(() => {
        if (toast.parentNode) toast.remove();
      }, 300);
    }
  }, 4000);
}
