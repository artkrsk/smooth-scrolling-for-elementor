# Changelog

## 1.0.11 – December 7, 2026

* added: themes that ship their own smooth scrolling can now switch the whole plugin off, the Elementor editor preview included, with the arts_smooth_scrolling/plugin_enabled filter.

## 1.0.10 – December 1, 2026

* improved: developers using the library outside WordPress get an engine that no longer looks for Elementor; the plugin now tells it when a page is open in the editor.

## 1.0.9 – November 26, 2026

* added: developers using the library outside WordPress can now pass partial or no options and get the same defaults as the plugin.

## 1.0.8 – November 21, 2026

* improved: confirmed compatibility with WordPress 7.2.
* fixed: anchor links whose target contains a stray percent sign, such as #100%, now scroll smoothly instead of jumping.

## 1.0.7 – November 16, 2026

* added: smooth scrolling now turns off for visitors whose system asks for reduced motion, and follows that setting when it changes, without a reload. Developers can switch this off with the arts/reduced_motion/enabled filter.

## 1.0.6 – November 2, 2026

* fixed: scrolling is now smoother and more even on pages that load GSAP, with no more occasional uneven steps.
* fixed: the plugin no longer changes how GSAP animations catch up after a slow frame on the rest of your page.

## 1.0.5 – October 21, 2026

* fixed: scrolling over an embed that uses the mouse wheel itself, such as a Google Map zooming with Cmd/Ctrl + scroll or a 3D viewer, no longer scrolls the page underneath.

## 1.0.4 – October 13, 2026

* fixed: links to panels inside Arts Horizontal Scroll sections keep working after that plugin's update.

## 1.0.3 – October 8, 2026

* fixed: anchor links that tabs, menus or other scripts have already handled are no longer scrolled a second time.
* fixed: links to panels inside Arts Horizontal Scroll sections now scroll to the right panel.

## 1.0.2 – September 20, 2026

* improved: updated the Lenis smooth-scrolling engine.

## 1.0.1 – August 18, 2026

* improved: confirmed compatibility with WordPress 7.1.

## 1.0.0 – August 17, 2026

Initial release.
