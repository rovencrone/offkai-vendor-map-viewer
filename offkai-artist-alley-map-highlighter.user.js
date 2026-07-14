// ==UserScript==
// @name         OffKai Vendor Map Booth Highlighter
// @namespace    https://offkaiexpo.com
// @version      2.0.0
// @Description  overlays highlighting over vendor map booth numbers matching search results (Artist Alley & Yabai Market)
// @match        https://offkaiexpo.com/vendors/artist-alley/*
// @match        https://offkaiexpo.com/vendors/yabai-market/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // ==================== SITE DETECTION ====================

    // Detect which vendor section we're on and return the appropriate config.
    function detectSite() {
        const path = window.location.pathname.toLowerCase();
        if (path.includes('yabai-market')) {
            return 'yabai-market';
        }
        return 'artist-alley'; // default fallback
    }

    const SITE_KEY = detectSite();

    // ==================== SITE CONFIGURATIONS ====================

    const SITE_CONFIGS = {
        'artist-alley': {
            // CSS selector for the map image on this page
            mapImageSelector: 'img[src*="Artist_Alley_Map_Only"]',
            // HTML table ID for Footable/ninja table
            tableSelector: '#footable_20798',
            // Column classes for booth number extraction
            boothColumnClass: 'ninja_clmn_nm_boothtable',
            // Original map image dimensions for scaling pixel positions
            mapImageWidth: 800,
            mapImageHeight: 977,
            // Map of booth/table numbers to their pixel positions on the map image
            // Format: { px, py, pw, ph } — pixel coordinates relative to the map image
            boothPositions: {
                'A19': { px: 36, py: 126, pw: 10, ph: 26 },
                'A18': { px: 36, py: 160, pw: 10, ph: 26 },
                'A17': { px: 36, py: 194, pw: 10, ph: 26 },
                'A16': { px: 36, py: 230, pw: 10, ph: 26 },
                'A15': { px: 36, py: 265, pw: 10, ph: 26 },
                'A14': { px: 36, py: 301, pw: 10, ph: 26 },
                'A13': { px: 36, py: 336, pw: 10, ph: 26 },
                'A12': { px: 36, py: 372, pw: 10, ph: 26 },
                'A11': { px: 36, py: 407, pw: 10, ph: 26 },

                'A10': { px: 36, py: 474, pw: 10, ph: 26 },
                'A9': { px: 36, py: 509, pw: 10, ph: 26 },
                'A8': { px: 36, py: 544, pw: 10, ph: 26 },
                'A7': { px: 36, py: 580, pw: 10, ph: 26 },
                'A6': { px: 36, py: 615, pw: 10, ph: 26 },
                'A5': { px: 36, py: 650, pw: 10, ph: 26 },
                'A4': { px: 36, py: 686, pw: 10, ph: 26 },
                'A3': { px: 36, py: 722, pw: 10, ph: 26 },
                'A2': { px: 36, py: 757, pw: 10, ph: 26 },
                'A1': { px: 36, py: 792, pw: 10, ph: 26 },

                'B16': { px: 124, py: 140, pw: 10, ph: 26 },
                'B15': { px: 124, py: 175, pw: 10, ph: 26 },
                'B14': { px: 124, py: 211, pw: 10, ph: 26 },
                'B13': { px: 124, py: 247, pw: 10, ph: 26 },
                'B12': { px: 124, py: 282, pw: 10, ph: 26 },
                'B11': { px: 124, py: 317, pw: 10, ph: 26 },
                'B10': { px: 124, py: 352, pw: 10, ph: 26 },
                'B9': { px: 124, py: 387, pw: 10, ph: 26 },

                'B8': { px: 124, py: 491, pw: 10, ph: 26 },
                'B7': { px: 124, py: 526, pw: 10, ph: 26 },
                'B6': { px: 124, py: 562, pw: 10, ph: 26 },
                'B5': { px: 124, py: 599, pw: 10, ph: 26 },
                'B4': { px: 124, py: 634, pw: 10, ph: 26 },
                'B3': { px: 124, py: 670, pw: 10, ph: 26 },
                'B2': { px: 124, py: 705, pw: 10, ph: 26 },
                'B1': { px: 124, py: 740, pw: 10, ph: 26 },

                'C16': { px: 169, py: 140, pw: 10, ph: 26 },
                'C15': { px: 169, py: 175, pw: 10, ph: 26 },
                'C14': { px: 169, py: 211, pw: 10, ph: 26 },
                'C13': { px: 169, py: 247, pw: 10, ph: 26 },
                'C12': { px: 169, py: 282, pw: 10, ph: 26 },
                'C11': { px: 169, py: 317, pw: 10, ph: 26 },
                'C10': { px: 169, py: 352, pw: 10, ph: 26 },
                'C9': { px: 169, py: 387, pw: 10, ph: 26 },

                'C8': { px: 169, py: 491, pw: 10, ph: 26 },
                'C7': { px: 169, py: 526, pw: 10, ph: 26 },
                'C6': { px: 169, py: 562, pw: 10, ph: 26 },
                'C5': { px: 169, py: 599, pw: 10, ph: 26 },
                'C4': { px: 169, py: 634, pw: 10, ph: 26 },
                'C3': { px: 169, py: 670, pw: 10, ph: 26 },
                'C2': { px: 169, py: 705, pw: 10, ph: 26 },
                'C1': { px: 169, py: 740, pw: 10, ph: 26 },

                'D16': { px: 253.5, py: 140, pw: 10, ph: 26 },
                'D15': { px: 253.5, py: 175, pw: 10, ph: 26 },
                'D14': { px: 253.5, py: 211, pw: 10, ph: 26 },
                'D13': { px: 253.5, py: 247, pw: 10, ph: 26 },
                'D12': { px: 253.5, py: 282, pw: 10, ph: 26 },
                'D11': { px: 253.5, py: 317, pw: 10, ph: 26 },
                'D10': { px: 253.5, py: 352, pw: 10, ph: 26 },
                'D9': { px: 253.5, py: 387, pw: 10, ph: 26 },

                'D8': { px: 253.5, py: 491, pw: 10, ph: 26 },
                'D7': { px: 253.5, py: 526, pw: 10, ph: 26 },
                'D6': { px: 253.5, py: 562, pw: 10, ph: 26 },
                'D5': { px: 253.5, py: 599, pw: 10, ph: 26 },
                'D4': { px: 253.5, py: 634, pw: 10, ph: 26 },
                'D3': { px: 253.5, py: 670, pw: 10, ph: 26 },
                'D2': { px: 253.5, py: 705, pw: 10, ph: 26 },
                'D1': { px: 253.5, py: 740, pw: 10, ph: 26 },

                'E16': { px: 298.5, py: 140, pw: 10, ph: 26 },
                'E15': { px: 298.5, py: 175, pw: 10, ph: 26 },
                'E14': { px: 298.5, py: 211, pw: 10, ph: 26 },
                'E13': { px: 298.5, py: 247, pw: 10, ph: 26 },
                'E12': { px: 298.5, py: 282, pw: 10, ph: 26 },
                'E11': { px: 298.5, py: 317, pw: 10, ph: 26 },
                'E10': { px: 298.5, py: 352, pw: 10, ph: 26 },
                'E9': { px: 298.5, py: 387, pw: 10, ph: 26 },

                'E8': { px: 298.5, py: 491, pw: 10, ph: 26 },
                'E7': { px: 298.5, py: 526, pw: 10, ph: 26 },
                'E6': { px: 298.5, py: 562, pw: 10, ph: 26 },
                'E5': { px: 298.5, py: 599, pw: 10, ph: 26 },
                'E4': { px: 298.5, py: 634, pw: 10, ph: 26 },
                'E3': { px: 298.5, py: 670, pw: 10, ph: 26 },
                'E2': { px: 298.5, py: 705, pw: 10, ph: 26 },
                'E1': { px: 298.5, py: 740, pw: 10, ph: 26 },

                'F16': { px: 384, py: 140, pw: 10, ph: 26 },
                'F15': { px: 384, py: 175, pw: 10, ph: 26 },
                'F14': { px: 384, py: 211, pw: 10, ph: 26 },
                'F13': { px: 384, py: 247, pw: 10, ph: 26 },
                'F12': { px: 384, py: 282, pw: 10, ph: 26 },
                'F11': { px: 384, py: 317, pw: 10, ph: 26 },
                'F10': { px: 384, py: 352, pw: 10, ph: 26 },
                'F9': { px: 384, py: 387, pw: 10, ph: 26 },

                'F8': { px: 384, py: 491, pw: 10, ph: 26 },
                'F7': { px: 384, py: 526, pw: 10, ph: 26 },
                'F6': { px: 384, py: 562, pw: 10, ph: 26 },
                'F5': { px: 384, py: 599, pw: 10, ph: 26 },
                'F4': { px: 384, py: 634, pw: 10, ph: 26 },
                'F3': { px: 384, py: 670, pw: 10, ph: 26 },
                'F2': { px: 384, py: 705, pw: 10, ph: 26 },
                'F1': { px: 384, py: 740, pw: 10, ph: 26 },

                'G16': { px: 429, py: 140, pw: 10, ph: 26 },
                'G15': { px: 429, py: 175, pw: 10, ph: 26 },
                'G14': { px: 429, py: 211, pw: 10, ph: 26 },
                'G13': { px: 429, py: 247, pw: 10, ph: 26 },
                'G12': { px: 429, py: 282, pw: 10, ph: 26 },
                'G11': { px: 429, py: 317, pw: 10, ph: 26 },
                'G10': { px: 429, py: 352, pw: 10, ph: 26 },
                'G9': { px: 429, py: 387, pw: 10, ph: 26 },

                'G8': { px: 429, py: 491, pw: 10, ph: 26 },
                'G7': { px: 429, py: 526, pw: 10, ph: 26 },
                'G6': { px: 429, py: 562, pw: 10, ph: 26 },
                'G5': { px: 429, py: 599, pw: 10, ph: 26 },
                'G4': { px: 429, py: 634, pw: 10, ph: 26 },
                'G3': { px: 429, py: 670, pw: 10, ph: 26 },
                'G2': { px: 429, py: 705, pw: 10, ph: 26 },
                'G1': { px: 429, py: 740, pw: 10, ph: 26 },

                'H16': { px: 511.5, py: 140, pw: 10, ph: 26 },
                'H15': { px: 511.5, py: 175, pw: 10, ph: 26 },
                'H14': { px: 511.5, py: 211, pw: 10, ph: 26 },
                'H13': { px: 511.5, py: 247, pw: 10, ph: 26 },
                'H12': { px: 511.5, py: 282, pw: 10, ph: 26 },
                'H11': { px: 511.5, py: 317, pw: 10, ph: 26 },
                'H10': { px: 511.5, py: 352, pw: 10, ph: 26 },
                'H9': { px: 511.5, py: 387, pw: 10, ph: 26 },

                'H8': { px: 511.5, py: 491, pw: 10, ph: 26 },
                'H7': { px: 511.5, py: 526, pw: 10, ph: 26 },
                'H6': { px: 511.5, py: 562, pw: 10, ph: 26 },
                'H5': { px: 511.5, py: 599, pw: 10, ph: 26 },
                'H4': { px: 511.5, py: 634, pw: 10, ph: 26 },
                'H3': { px: 511.5, py: 670, pw: 10, ph: 26 },
                'H2': { px: 511.5, py: 705, pw: 10, ph: 26 },
                'H1': { px: 511.5, py: 740, pw: 10, ph: 26 },

                'J16': { px: 556.5, py: 140, pw: 10, ph: 26 },
                'J15': { px: 556.5, py: 175, pw: 10, ph: 26 },
                'J14': { px: 556.5, py: 211, pw: 10, ph: 26 },
                'J13': { px: 556.5, py: 247, pw: 10, ph: 26 },
                'J12': { px: 556.5, py: 282, pw: 10, ph: 26 },
                'J11': { px: 556.5, py: 317, pw: 10, ph: 26 },
                'J10': { px: 556.5, py: 352, pw: 10, ph: 26 },
                'J9': { px: 556.5, py: 387, pw: 10, ph: 26 },

                'J8': { px: 556.5, py: 491, pw: 10, ph: 26 },
                'J7': { px: 556.5, py: 526, pw: 10, ph: 26 },
                'J6': { px: 556.5, py: 562, pw: 10, ph: 26 },
                'J5': { px: 556.5, py: 599, pw: 10, ph: 26 },
                'J4': { px: 556.5, py: 634, pw: 10, ph: 26 },
                'J3': { px: 556.5, py: 670, pw: 10, ph: 26 },
                'J2': { px: 556.5, py: 705, pw: 10, ph: 26 },
                'J1': { px: 556.5, py: 740, pw: 10, ph: 26 },

                '101': { px: 268, py: 838, pw: 38, ph: 38 },

                '102': { px: 356, py: 838, pw: 38, ph: 38 },

                '103': { px: 444, py: 838, pw: 38, ph: 38 },

                '104': { px: 542, py: 860, pw: 38, ph: 38 },
                '105': { px: 542, py: 818, pw: 38, ph: 38 },
                '106': { px: 583, py: 860, pw: 38, ph: 38 },
                '107': { px: 583, py: 818, pw: 38, ph: 38 },

                '108': { px: 713, py: 819, pw: 76, ph: 76 },

                '118': { px: 662, py: 139, pw: 38, ph: 36 },
                '117': { px: 662, py: 179, pw: 38, ph: 36 },
                '116': { px: 662, py: 222, pw: 38, ph: 80 },

                '130': { px: 704, py: 139, pw: 38, ph: 36 },
                '129': { px: 704, py: 179, pw: 38, ph: 36 },
                '128': { px: 704, py: 222, pw: 38, ph: 38 },
                '127': { px: 704, py: 264, pw: 38, ph: 38 },

                '111': { px: 662, py: 612, pw: 38, ph: 36 },
                '110': { px: 662, py: 654, pw: 38, ph: 36 },
                '109': { px: 662, py: 695, pw: 38, ph: 80 },

                '122': { px: 704, py: 612, pw: 38, ph: 36 },
                '121': { px: 704, py: 654, pw: 38, ph: 36 },
                '120': { px: 704, py: 694, pw: 38, ph: 38 },
                '119': { px: 704, py: 737, pw: 38, ph: 38 },

                '115': { px: 662, py: 376, pw: 38, ph: 38 },
                '114': { px: 662, py: 418, pw: 38, ph: 38 },
                '113': { px: 662, py: 460, pw: 38, ph: 38 },
                '112': { px: 662, py: 502, pw: 38, ph: 38 },

                '126': { px: 704, py: 376, pw: 38, ph: 38 },
                '125': { px: 704, py: 418, pw: 38, ph: 38 },
                '124': { px: 704, py: 460, pw: 38, ph: 38 },
                '123': { px: 704, py: 502, pw: 38, ph: 38 },
            },
        },

        'yabai-market': {
            // CSS selector for the map image on this page
            // Note: Use a unique identifier - the map image is the one with width="800" and height="977"
            // Avoiding src matching because the logo also contains "Yabai_Market"
            mapImageSelector: 'img[width="800"][height="977"]',
            // HTML table ID for Footable/ninja table
            tableSelector: '#footable_20973',
            // Column class for booth/table number (Table #)
            boothColumnClass: 'ninja_clmn_nm_number',
            // Original map image dimensions for scaling pixel positions
            mapImageWidth: 800,
            mapImageHeight: 977,
            // Map of booth numbers to pixel positions on the 800x977 map image.
            boothPositions: {
                '1': { px: 344, py: 290, pw: 24, ph: 65 },
                '2': { px: 344, py: 378, pw: 24, ph: 65 },
                '3': { px: 344, py: 466, pw: 24, ph: 65 },
                '4': { px: 344, py: 554, pw: 24, ph: 65 },
                '5': { px: 344, py: 644, pw: 24, ph: 65 },

                '10': { px: 445, py: 290, pw: 24, ph: 65 },
                '9': { px: 445, py: 378, pw: 24, ph: 65 },
                '8': { px: 445, py: 466, pw: 24, ph: 65 },
                '7': { px: 445, py: 554, pw: 24, ph: 65 },
                '6': { px: 445, py: 644, pw: 24, ph: 65 },

                '11': { px: 584, py: 134, pw: 65, ph: 24 },

                '12': { px: 690, py: 195, pw: 24, ph: 65 },
                '13': { px: 690, py: 283, pw: 24, ph: 65 },
                '14': { px: 690, py: 371, pw: 24, ph: 65 },
                '15': { px: 690, py: 459, pw: 24, ph: 65 },
                '16': { px: 690, py: 549, pw: 24, ph: 65 },
                '17': { px: 690, py: 638, pw: 24, ph: 65 },
                '18': { px: 690, py: 728, pw: 24, ph: 65 },

                '24': { px: 116, py: 852, pw: 65, ph: 24 },
                '23': { px: 207, py: 852, pw: 65, ph: 24 },
                '22': { px: 299, py: 852, pw: 65, ph: 24 },
                '21': { px: 393, py: 852, pw: 65, ph: 24 },
                '20': { px: 486, py: 852, pw: 65, ph: 24 },
                '19': { px: 578, py: 852, pw: 65, ph: 24 },

                // Nothing to render for Booths 100-103 as they ain't got nothing to return in the search
            },
        },
    };

    // Get the active site configuration
    const CONFIG = SITE_CONFIGS[SITE_KEY];
    if (!CONFIG) {
        throw new Error('Unsupported vendor section');
    }


    // ==================== ACTIVE REFERENCES (from current site config) ====================

    // Shorthand references to the active config for cleaner function code
    const BOOTH_POSITIONS = CONFIG.boothPositions;
    const TABLE_ID = CONFIG.tableSelector.replace('#', '');
    const BOOTH_COLUMN_CLASS = CONFIG.boothColumnClass;
    const MAP_IMAGE_SELECTOR = CONFIG.mapImageSelector;
    const MAP_IMG_WIDTH = CONFIG.mapImageWidth || 800;
    const MAP_IMG_HEIGHT = CONFIG.mapImageHeight || 977;

    let highlightLayer = null;
    let isHighlighting = false;

    // Normalize booth/table input to match our lookup keys
    // Handles input like "A01" -> "A1", "101" -> "101", "A1 (Fri)" -> "A1"
    function normalizeBoothInput(input) {
        // Strip any extra text like "(Fri)", "(Sat)", "(Sun)"
        let clean = input.replace(/\s*\(.*?\)\s*/g, '').trim();
        // Remove leading zeros from letter-number combos: A01 -> A1
        clean = clean.replace(/^([A-Za-z])0(\d+)$/, '$1$2');
        // Don't transform pure 3-digit booth numbers (100-130 range)
        // Keep them as-is for BOOTH_POSITIONS lookup
        if (/^\d{3}$/.test(clean)) {
            return clean;
        }
        return clean.toUpperCase();
    }

    // Extract all visible booth/table numbers from the table's filtered rows
    function extractBoothNumbersFromTable() {
        const boothNumbers = new Set();

        // Find all visible table rows in the current site's table
        const rows = document.querySelectorAll(`#${TABLE_ID} tbody tr`);

        rows.forEach((row, idx) => {
            // Check if row is hidden - Footable adds display:none to HIDDEN rows only
            const styleAttr = row.getAttribute('style') || '';
            const isHidden = styleAttr.includes('display: none') || row.hidden || row.style.display === 'none';

            if (isHidden) {
                return;
            }

            const firstCell = row.querySelector(`.${BOOTH_COLUMN_CLASS}`) || row.querySelector('td:first-child');
            if (!firstCell) {
                return;
            }

            const rawText = firstCell.textContent || '';

            // First, check if the raw text IS a valid booth number (for YABAI Market, rows are plain numbers like "1", "2", etc.)
            // This handles cases where the cell contains ONLY the booth number
            let rawTrimmed = rawText.trim();
            if (BOOTH_POSITIONS[rawTrimmed]) {
                boothNumbers.add(rawTrimmed);
                return;
            }

            // Remove the hidden-sort content (padded leading number like "0012" -> "")
            // But keep the booth number itself: only strip leading zeros
            let boothText = rawText.replace(/^0+\d*\s*/, '').replace(/^\d+\s*/, '').trim();

            // Normalize and check if it's a valid booth
            let normalized = normalizeBoothInput(boothText);
            if (normalized && BOOTH_POSITIONS[normalized]) {
                boothNumbers.add(normalized);
                return;
            }

            // Fallback: sort key and booth number may be concatenated without a space
            // (e.g., rawText "00118118"), so boothText ends up empty.
            // Check if the last 3 chars of rawText form a valid booth number.
            if (!boothText) {
                const endMatch = rawText.trim().match(/(\d{3})$/);
                if (endMatch && BOOTH_POSITIONS[endMatch[1]]) {
                    boothNumbers.add(endMatch[1]);
                }
            }

            // Additional fallback: check if raw text contains any valid booth number
            if (!boothText || !BOOTH_POSITIONS[normalized]) {
                const numMatch = rawTrimmed.match(/^(\d+)$/);
                if (numMatch && BOOTH_POSITIONS[numMatch[1]]) {
                    boothNumbers.add(numMatch[1]);
                    return;
                }
            }

            // Final fallback: strip all leading zeros and check directly (handles "0012" -> "12")
            if (!boothText || !BOOTH_POSITIONS[normalized]) {
                const stripped = rawTrimmed.replace(/^0+/, '');
                if (stripped && BOOTH_POSITIONS[stripped]) {
                    boothNumbers.add(stripped);
                }
            }
        });

        return Array.from(boothNumbers);
    }

    // Convert booth/table to pixel position on the map image.
    // Uses pixel-based positions: { px, py, pw, ph } for direct pixel coordinates.
    // When the image is displayed at a different size than the original,
    // coordinates are scaled proportionally.
    function getBoothPosition(boothKey, scale) {
        const pos = BOOTH_POSITIONS[boothKey];
        if (!pos) return null;

        return {
            x: pos.px * scale,
            y: pos.py * scale,
            width: pos.pw * scale,
            height: pos.ph * scale
        };
    }

    // Create or get the SVG highlight layer overlaid on the map image
    function getHighlightLayer() {
        if (highlightLayer && highlightLayer.isConnected) return highlightLayer;
        highlightLayer = null;

        // Find the map image using the current site's selector
        const mapImage = document.querySelector(MAP_IMAGE_SELECTOR);
        if (!mapImage) return null;

        const mapOffsetWidth = mapImage.offsetWidth;
        const mapOffsetHeight = mapImage.offsetHeight;

        // Create a wrapper if not already created
        let wrapper = mapImage.parentElement;
        if (!wrapper || !wrapper.classList.contains('map-wrapper')) {
            wrapper = document.createElement('div');
            wrapper.className = 'map-wrapper';
            wrapper.style.position = 'relative';
            wrapper.style.display = 'inline-block';
            wrapper.style.width = mapOffsetWidth + 'px';
            wrapper.style.height = mapOffsetHeight + 'px';

            mapImage.parentElement.insertBefore(wrapper, mapImage);
            wrapper.appendChild(mapImage);
        }

        // Create SVG overlay if not exists
        let svgOverlay = wrapper.querySelector('.highlight-svg-overlay');
        if (!svgOverlay) {
            svgOverlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svgOverlay.classList.add('highlight-svg-overlay');
            svgOverlay.style.position = 'absolute';
            svgOverlay.style.top = '0';
            svgOverlay.style.left = '0';
            svgOverlay.style.width = '100%';
            svgOverlay.style.height = '100%';
            svgOverlay.style.pointerEvents = 'none';
            svgOverlay.style.zIndex = '10';
            wrapper.appendChild(svgOverlay);
        }

        highlightLayer = svgOverlay;
        return highlightLayer;
    }

    // Draw green rectangles over the specified booth positions
    function drawHighlights(boothList) {
        const svg = getHighlightLayer();
        if (!svg) {
            return;
        }

        // Clear existing highlights
        svg.innerHTML = '';

        // Set SVG dimensions to match the wrapper
        const wrapper = svg.parentElement;
        const wrapperW = wrapper.offsetWidth;
        const wrapperH = wrapper.offsetHeight;
        svg.setAttribute('viewBox', `0 0 ${wrapperW} ${wrapperH}`);
        svg.style.width = wrapperW + 'px';
        svg.style.height = wrapperH + 'px';

        if (boothList.length === 0) {
            isHighlighting = false;
            syncButtonState();
            return;
        }

        // Compute scale once for all booths in this draw pass
        const mapImage = document.querySelector(MAP_IMAGE_SELECTOR);
        let scale = 1;
        if (mapImage && mapImage.offsetWidth > 0 && mapImage.offsetHeight > 0) {
            scale = Math.min(mapImage.offsetWidth / MAP_IMG_WIDTH, mapImage.offsetHeight / MAP_IMG_HEIGHT);
        }

        isHighlighting = true;
        syncButtonState();

        // Draw each highlight
        boothList.forEach(boothKey => {
            const pos = getBoothPosition(boothKey, scale);
            if (!pos) {
                return;
            }

            // Create rectangle with slight padding to cover the label
            const pad = 3;
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', pos.x - pad);
            rect.setAttribute('y', pos.y - pad);
            rect.setAttribute('width', pos.width + pad * 2);
            rect.setAttribute('height', pos.height + pad * 2);
            rect.setAttribute('fill', 'rgba(0, 200, 0, 0.4)');
            rect.setAttribute('stroke', '#00CC00');
            rect.setAttribute('stroke-width', '3');
            rect.setAttribute('rx', '4');
            svg.appendChild(rect);

            // Add booth number label
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', pos.x + pos.width / 2);
            text.setAttribute('y', pos.y + pos.height / 2 + 5);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('fill', '#FFFFFF');
            text.setAttribute('font-size', '14');
            text.setAttribute('font-weight', 'bold');
            text.setAttribute('paint-order', 'stroke');
            text.setAttribute('stroke', '#00CC00');
            text.setAttribute('stroke-width', '3');
            text.setAttribute('stroke-linejoin', 'round');
            text.textContent = boothKey;
            svg.appendChild(text);
        });
    }

    // Clear all highlights
    function clearHighlights() {
        const svg = getHighlightLayer();
        if (svg) {
            svg.innerHTML = '';
        }
        isHighlighting = false;
        syncButtonState();
    }

    // Main function to update highlights based on table filter state
    function updateHighlights() {
        const boothList = extractBoothNumbersFromTable();
        drawHighlights(boothList);
        updateBoothListDisplay(boothList);
    }

    // Sync the toggle button label and color to the current isHighlighting state
    function syncButtonState() {
        const btn = document.getElementById('map-highlight-toggle-btn');
        if (!btn) return;
        if (isHighlighting) {
            btn.textContent = '🗺️ Clear Highlights';
            btn.style.background = '#F44336';
        } else {
            btn.textContent = '🗺️ Highlight Booths';
            btn.style.background = '#2196F3';
        }
    }

    // Create a toggle button for the highlight feature
    function createToggleButton() {
        // Check if button already exists
        let btn = document.getElementById('map-highlight-toggle-btn');
        if (btn) return btn;

        btn = document.createElement('button');
        btn.id = 'map-highlight-toggle-btn';
        btn.textContent = '🗺️ Highlight Booths';
        btn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 999999;
            padding: 12px 20px;
            background: #2196F3;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            transition: background 0.2s;
        `;

        btn.addEventListener('mouseenter', () => {
            btn.style.background = '#1976D2';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.background = '#2196F3';
        });
        btn.addEventListener('click', () => {
            if (isHighlighting) {
                clearHighlights();
            } else {
                updateHighlights();
            }
        });

        document.body.appendChild(btn);
        return btn;
    }

    // Create a booth list display element
    function createBoothListDisplay() {
        let display = document.getElementById('map-highlight-booth-list');
        if (display) return display;

        display = document.createElement('div');
        display.id = 'map-highlight-booth-list';
        display.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            z-index: 999999;
            background: rgba(0, 0, 0, 0.85);
            color: #00FF00;
            padding: 12px 16px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 12px;
            max-width: 300px;
            max-height: 200px;
            overflow-y: auto;
            pointer-events: none;
            display: none;
            line-height: 1.6;
        `;
        document.body.appendChild(display);
        return display;
    }

    // Update the booth list display
    function updateBoothListDisplay(boothList) {
        const display = createBoothListDisplay();
        if (boothList.length === 0) {
            display.style.display = 'none';
            return;
        }
        display.innerHTML = '<strong style="color: #00FFFF;">Matched Booths:</strong><br>' +
            boothList.map(b => `<span style="color: #FFFF00;">${b}</span>`).join('<br>');
        display.style.display = 'block';
    }


    // ==================== INITIALIZATION ====================

    function init() {
        // Create toggle button
        createToggleButton();

        let lastBoothKey = '';

        function checkAndUpdate() {
            const boothList = extractBoothNumbersFromTable();
            const key = boothList.slice().sort().join(',');
            if (key !== lastBoothKey) {
                lastBoothKey = key;
                updateHighlights();
            }
        }

        // Debounce so rapid-fire mutations (e.g. 100 rows hidden at once)
        // only trigger one re-read after the DOM has settled.
        let debounceTimer;
        function debouncedCheck() {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(checkAndUpdate, 150);
        }

        function startObserver() {
            // Observe the table element itself, not just tbody — if the plugin
            // rebuilds tbody the observer would be watching a detached node.
            const table = document.querySelector(`#${TABLE_ID}`);
            if (!table) {
                // Table not yet in DOM, retry shortly
                setTimeout(startObserver, 500);
                return;
            }

            // No attributeFilter restriction: Footable/Ninja Tables may toggle
            // style, class, hidden, or aria-* attributes to show/hide rows.
            // childList catches row insertions/deletions as well.
            const observer = new MutationObserver(debouncedCheck);
            observer.observe(table, {
                childList: true,
                attributes: true,
                subtree: true
            });

            // Initial check
            checkAndUpdate();
        }

        // Delay startup to let the page and table fully initialize
        setTimeout(startObserver, 2000);
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();