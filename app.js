/*
 * NexusBI Dashboard Design System
 * Modern, responsive, and glassmorphic UI stylesheet
 */
:root {
  /* Fonts */
  --font-display: 'Outfit', sans-serif;
  --font-sans: 'Inter', sans-serif;
  --font-mono: 'Fira Code', 'Courier New', Courier, monospace;
  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
  /* Border Radius */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-full: 9999px;
  /* Theme: Dark (Default) */
  --bg-primary: hsl(222, 47%, 9%);
  --bg-secondary: hsl(223, 47%, 14%);
  --bg-sidebar: hsl(223, 47%, 12%);
  --border-color: hsl(223, 30%, 20%);
  --text-primary: hsl(210, 40%, 98%);
  --text-secondary: hsl(215, 20%, 65%);
  --text-muted: hsl(215, 15%, 45%);
  
  --accent-primary: hsl(245, 85%, 66%);
  --accent-primary-hover: hsl(245, 85%, 72%);
  --accent-primary-light: hsla(245, 85%, 66%, 0.15);
  
  --success: hsl(142, 70%, 45%);
  --success-light: hsla(142, 70%, 45%, 0.15);
  --danger: hsl(350, 80%, 55%);
  --danger-light: hsla(350, 80%, 55%, 0.15);
  --warning: hsl(38, 90%, 55%);
  --warning-light: hsla(38, 90%, 55%, 0.15);
  --info: hsl(199, 85%, 50%);
  --info-light: hsla(199, 85%, 50%, 0.15);
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 16px 40px rgba(0, 0, 0, 0.4);
  --glass-bg: rgba(22, 30, 47, 0.7);
  --glass-border: rgba(255, 255, 255, 0.05);
  --glass-blur: 16px;
  
  --map-tile-filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
}
/* Light Theme Variables */
[data-theme="light"] {
  --bg-primary: hsl(210, 40%, 96%);
  --bg-secondary: hsl(0, 0%, 100%);
  --bg-sidebar: hsl(214, 32%, 93%);
  --border-color: hsl(214, 30%, 88%);
  --text-primary: hsl(222, 47%, 12%);
  --text-secondary: hsl(215, 20%, 40%);
  --text-muted: hsl(215, 12%, 55%);
  
  --accent-primary: hsl(245, 80%, 58%);
  --accent-primary-hover: hsl(245, 80%, 50%);
  --accent-primary-light: hsla(245, 80%, 58%, 0.1);
  
  --success: hsl(142, 76%, 34%);
  --success-light: hsla(142, 76%, 34%, 0.1);
  --danger: hsl(350, 72%, 48%);
  --danger-light: hsla(350, 72%, 48%, 0.1);
  --warning: hsl(38, 92%, 40%);
  --warning-light: hsla(38, 92%, 40%, 0.1);
  --info: hsl(199, 85%, 40%);
  --info-light: hsla(199, 85%, 40%, 0.1);
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 8px 24px rgba(149, 157, 165, 0.15);
  --shadow-lg: 0 16px 40px rgba(149, 157, 165, 0.2);
  --glass-bg: rgba(255, 255, 255, 0.75);
  --glass-border: rgba(0, 0, 0, 0.04);
  --glass-blur: 16px;
  
  --map-tile-filter: none;
}
/* Reset */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  font-family: var(--font-sans);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.5;
  overflow-x: hidden;
  transition: background-color var(--transition-normal), color var(--transition-normal);
}
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: -0.02em;
}
/* Layout */
.app-container {
  display: flex;
  min-height: 100vh;
  position: relative;
}
/* Sidebar Styling */
.sidebar {
  width: 300px;
  background-color: var(--bg-sidebar);
  border-right: 1px solid var(--border-color);
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: transform var(--transition-normal), background-color var(--transition-normal);
  overflow-y: auto;
}
.sidebar.hidden {
  transform: translateX(-100%);
  position: absolute;
}
.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
}
.brand-icon {
  width: 42px;
  height: 42px;
  background-color: var(--accent-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: var(--shadow-sm);
}
.brand-text h1 {
  font-size: 20px;
  font-weight: 800;
  line-height: 1;
}
.brand-text span {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
/* Nav Menu */
.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 32px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: all var(--transition-fast);
  width: 100%;
}
.nav-item:hover {
  background-color: var(--border-color);
  color: var(--text-primary);
}
.nav-item.active {
  background-color: var(--accent-primary);
  color: white;
  box-shadow: var(--shadow-sm);
}
.nav-item i {
  width: 18px;
  height: 18px;
}
/* Filters Layout */
.filter-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--border-color);
  padding-top: 24px;
  margin-bottom: 16px;
}
.filter-panel-header h3 {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}
.filter-panel-body {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex-grow: 1;
}
.filter-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.filter-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 6px;
}
.filter-label i {
  width: 14px;
  height: 14px;
}
/* Custom Checkbox Selects */
.custom-select-checkboxes {
  max-height: 110px;
  overflow-y: auto;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  padding: 6px 12px;
  background-color: rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.checkbox-option {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 2px 0;
  user-select: none;
}
.checkbox-option:hover {
  color: var(--text-primary);
}
.checkbox-option input[type="checkbox"] {
  accent-color: var(--accent-primary);
  cursor: pointer;
}
.date-range-inputs {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.date-input-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--text-muted);
}
.date-input-wrapper input[type="date"] {
  background-color: rgba(0, 0, 0, 0.15);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  padding: 6px 10px;
  font-family: var(--font-sans);
  font-size: 12px;
  width: 80%;
}
.form-select, .form-input {
  width: 100%;
  padding: 8px 12px;
  background-color: rgba(0, 0, 0, 0.15);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 13px;
  outline: none;
  transition: border-color var(--transition-fast);
}
.form-select:focus, .form-input:focus {
  border-color: var(--accent-primary);
}
/* Sidebar Footer */
.sidebar-footer {
  margin-top: 24px;
  border-top: 1px solid var(--border-color);
  padding-top: 16px;
}
.datasource-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: var(--border-color);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 500;
  color: var(--text-secondary);
}
.pulse-indicator {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  position: relative;
}
.pulse-indicator::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border-radius: var(--radius-full);
  animation: pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
}
.pulse-indicator.green { background-color: var(--success); }
.pulse-indicator.green::after { box-shadow: 0 0 0 4px var(--success-light); }
.pulse-indicator.blue { background-color: var(--info); }
.pulse-indicator.blue::after { box-shadow: 0 0 0 4px var(--info-light); }
@keyframes pulse-ring {
  0% { transform: scale(0.95); opacity: 0.9; }
  50% { transform: scale(1.3); opacity: 0; }
  100% { transform: scale(0.95); opacity: 0; }
}
/* Main Content Area */
.main-content {
  flex-grow: 1;
  padding: 32px;
  overflow-y: auto;
  max-height: 100vh;
}
.content-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
  gap: 20px;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.header-title-area h2 {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.2;
}
.header-title-area p {
  font-size: 13px;
  margin-top: 2px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  border: none;
  background: none;
}
.btn-primary {
  background-color: var(--accent-primary);
  color: white;
}
.btn-primary:hover {
  background-color: var(--accent-primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}
.btn-outline {
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  background-color: rgba(255, 255, 255, 0.02);
}
.btn-outline:hover {
  background-color: var(--border-color);
}
.btn-outline-small {
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  padding: 6px 12px;
  font-size: 12px;
  border-radius: var(--radius-sm);
}
.btn-outline-small:hover, .btn-outline-small.active {
  background-color: var(--border-color);
  color: var(--text-primary);
}
.btn-icon {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}
.btn-icon:hover {
  background-color: var(--border-color);
  color: var(--text-primary);
}
.btn-icon-small {
  padding: 4px;
  border-radius: var(--radius-sm);
  color: var(--text-muted);
}
.btn-icon-small:hover {
  color: var(--text-primary);
  background-color: var(--border-color);
}
/* Theme Icons */
.sun-icon { display: none; }
.moon-icon { display: block; }
[data-theme="light"] .sun-icon { display: block; }
[data-theme="light"] .moon-icon { display: none; }
/* Dropdown */
.dropdown {
  position: relative;
  display: inline-block;
}
.dropdown-content {
  display: none;
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  background-color: var(--bg-secondary);
  min-width: 180px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  z-index: 150;
  overflow: hidden;
}
.dropdown-content button {
  background: none;
  border: none;
  padding: 12px 16px;
  width: 100%;
  text-align: left;
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}
.dropdown-content button:hover {
  background-color: var(--border-color);
  color: var(--text-primary);
}
.dropdown:hover .dropdown-content {
  display: block;
}
/* KPI Grid */
.kpi-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}
.kpi-card {
  background-color: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
.kpi-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: var(--border-color);
}
.kpi-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}
.kpi-icon-wrapper.sales { background-color: var(--accent-primary); }
.kpi-icon-wrapper.revenue { background-color: var(--info); }
.kpi-icon-wrapper.profit { background-color: var(--success); }
.kpi-icon-wrapper.margin { background-color: var(--warning); }
.kpi-icon-wrapper.aov { background-color: hsl(280, 75%, 60%); }
.kpi-icon-wrapper.orders { background-color: hsl(160, 60%, 45%); }
.kpi-data {
  display: flex;
  flex-direction: column;
}
.kpi-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
.kpi-value {
  font-size: 24px;
  font-weight: 800;
  line-height: 1.2;
  margin: 2px 0 4px 0;
  font-family: var(--font-display);
}
.kpi-growth {
  font-size: 11px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 2px;
}
.kpi-growth i {
  width: 12px;
  height: 12px;
}
/* Card Components */
.card {
  background-color: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: background-color var(--transition-normal), border-color var(--transition-normal);
}
.card-header {
  padding: 24px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.card-title {
  font-size: 16px;
  font-weight: 700;
}
.card-subtitle {
  font-size: 12px;
  color: var(--text-secondary);
  display: block;
}
.card-body {
  padding: 24px;
  position: relative;
  flex-grow: 1;
}
.card-body.p-0 {
  padding: 0;
}
/* Grids layout */
.grid-layout {
  display: grid;
  gap: 24px;
}
.grid-2x1 {
  grid-template-columns: 2fr 1fr;
}
.grid-1x2 {
  grid-template-columns: 1fr 2fr;
}
.grid-1x1 {
  grid-template-columns: 1fr;
}
.flex-grow-2 {
  flex-grow: 2;
}
@media (max-width: 1024px) {
  .grid-2x1, .grid-1x2 {
    grid-template-columns: 1fr;
  }
}
.mt-4 { margin-top: 24px; }
.mr-1 { margin-right: 4px; }
.py-4 { padding-top: 16px; padding-bottom: 16px; }
.text-center { text-align: center; }
.text-right { text-align: right; }
.text-secondary { color: var(--text-secondary); }
.text-success { color: var(--success); }
.text-sm { font-size: 12px; }
.text-xs { font-size: 11px; }
/* Charts Layout */
.chart-container {
  min-height: 320px;
  width: 100%;
}
/* Tables */
.scrollable-table-container {
  overflow-x: auto;
  max-height: 380px;
  overflow-y: auto;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}
.data-table th {
  padding: 12px 16px;
  border-bottom: 2px solid var(--border-color);
  color: var(--text-secondary);
  font-weight: 600;
  background-color: rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 10;
}
.data-table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-primary);
  font-weight: 500;
}
.data-table tbody tr {
  transition: background-color var(--transition-fast);
}
.data-table tbody tr:hover {
  background-color: rgba(255, 255, 255, 0.02);
}
[data-theme="light"] .data-table tbody tr:hover {
  background-color: rgba(0, 0, 0, 0.02);
}
/* Tab Panels Visibility */
.tab-content {
  display: none;
}
.tab-content.active {
  display: block;
}
/* Leaflet Map Customizations */
.leaflet-container {
  background-color: var(--bg-primary);
  font-family: var(--font-sans);
}
.leaflet-tile {
  filter: var(--map-tile-filter);
  transition: filter var(--transition-normal);
}
.leaflet-bar {
  border: 1px solid var(--border-color) !important;
  box-shadow: var(--shadow-sm) !important;
}
.leaflet-bar a {
  background-color: var(--bg-secondary) !important;
  color: var(--text-primary) !important;
  border-bottom: 1px solid var(--border-color) !important;
  transition: all var(--transition-fast);
}
.leaflet-bar a:hover {
  background-color: var(--border-color) !important;
}
.leaflet-popup-content-wrapper {
  background-color: var(--bg-secondary) !important;
  color: var(--text-primary) !important;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md) !important;
  box-shadow: var(--shadow-md) !important;
}
.leaflet-popup-tip {
  background-color: var(--bg-secondary) !important;
  border: 1px solid var(--border-color);
}
.custom-map-tooltip {
  font-size: 12px;
}
.custom-map-tooltip h5 {
  font-size: 14px;
  margin-bottom: 4px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 4px;
}
.tooltip-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 2px;
}
/* Data Manager & File Upload Zone */
.upload-zone {
  border: 2px dashed var(--border-color);
  border-radius: var(--radius-lg);
  padding: 40px 24px;
  text-align: center;
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.08);
  transition: all var(--transition-fast);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.upload-zone:hover, .upload-zone.dragging {
  border-color: var(--accent-primary);
  background-color: rgba(0, 0, 0, 0.12);
}
.upload-icon {
  width: 48px;
  height: 48px;
  color: var(--text-muted);
}
/* Forms layout inside connections */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.form-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}
.form-input {
  background-color: rgba(0, 0, 0, 0.15);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  padding: 10px 14px;
  font-size: 13px;
}
.connection-status-banner {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  font-size: 12px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
}
.connection-status-banner.success {
  background-color: var(--success-light);
  border: 1px solid var(--success);
  color: var(--success);
}
.connection-status-banner.error {
  background-color: var(--danger-light);
  border: 1px solid var(--danger);
  color: var(--danger);
}
.connection-status-banner.loading {
  background-color: var(--accent-primary-light);
  border: 1px solid var(--accent-primary);
  color: var(--text-primary);
}
/* SQL Console */
.sql-console-grid {
  display: grid;
  grid-template-columns: 2.5fr 1fr;
  gap: 20px;
}
@media (max-width: 900px) {
  .sql-console-grid {
    grid-template-columns: 1fr;
  }
}
.editor-header {
  background-color: rgba(0, 0, 0, 0.2);
  border: 1px solid var(--border-color);
  border-bottom: none;
  padding: 10px 16px;
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.sql-engine-label {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sql-textarea {
  width: 100%;
  background-color: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--border-color);
  border-radius: 0 0 var(--radius-sm) var(--radius-sm);
  color: #a9b7c6;
  font-family: var(--font-mono);
  font-size: 13px;
  padding: 16px;
  outline: none;
  resize: vertical;
  line-height: 1.6;
}
.sql-textarea:focus {
  border-color: var(--accent-primary);
}
.sql-action-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}
.sql-schema-pane {
  display: flex;
  flex-direction: column;
}
.schema-list {
  border: 1px solid var(--border-color);
  border-radius: 0 0 var(--radius-sm) var(--radius-sm);
  background-color: rgba(0, 0, 0, 0.1);
  padding: 12px 16px;
  max-height: 230px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.schema-item {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.05);
  padding-bottom: 4px;
}
.schema-item strong {
  font-family: var(--font-sans);
  color: var(--text-primary);
}
.schema-item span {
  font-family: var(--font-mono);
  color: var(--text-muted);
  font-size: 11px;
}
.sql-results-table-container {
  overflow-x: auto;
  max-height: 300px;
  overflow-y: auto;
  border: 1px solid var(--border-color);
  border-radius: 0 0 var(--radius-sm) var(--radius-sm);
  background-color: rgba(0, 0, 0, 0.05);
}
.sql-results-table th {
  background-color: rgba(0, 0, 0, 0.15);
}
.sql-results-table td {
  font-family: var(--font-mono);
  font-size: 12px;
}
.file-info-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 8px;
}
.file-info-badge i {
  color: var(--accent-primary);
  width: 24px;
  height: 24px;
}
.file-info-badge div {
  display: flex;
  flex-direction: column;
}
.file-info-badge span {
  font-size: 13px;
  font-weight: 600;
}
.file-info-badge small {
  font-size: 11px;
  color: var(--text-secondary);
}
.progress-bar-wrapper {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: var(--radius-full);
  height: 6px;
  width: 100%;
  overflow: hidden;
}
.progress-bar-fill {
  background-color: var(--accent-primary);
  height: 100%;
  transition: width var(--transition-fast);
}
/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: var(--radius-full);
}
::-webkit-scrollbar-thumb:hover {
  background: var(--text-muted);
}
