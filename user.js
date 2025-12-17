// Firefox User Preferences

// Place in your Firefox profile directory
// Mac: ~/Library/Application\ Support/Firefox/Profiles/${profile}/user.js

user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("browser.newtabpage.activity-stream.showWeather", false);
// 0 = blank, 1 = home (browser.startup.homepage), 2 = last visited page, 3 = resume previous browser session
user_pref("browser.startup.page", 3);
user_pref("browser.formfill.enable", false);
user_pref("browser.tabs.crashReporting.sendReport", false);
user_pref("browser.tabs.groups.smart.userEnabled", false);
user_pref("browser.ml.linkPreview.enabled", false);
user_pref("browser.ml.linkPreview.longPress", false);
user_pref("sidebar.visibility", "hide-sidebar");
user_pref("browser.warnOnQuitShortcut", false);
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.usage.uploadEnabled", false);
user_pref("privacy.userContext.enabled", true);
user_pref("privacy.userContext.newTabContainerOnLeftClick.enabled", true);
user_pref("privacy.userContext.ui.enabled", true);
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
user_pref("browser.urlbar.suggest.quicksuggest.sponsored", false);
user_pref("dom.security.https_only_mode", true);
// 0 - default off, 1 - reserved/off, 2 - TRR first, 3 - TRR only, 4 - reserved/off, 5 off by choice
// 5 for local pihole
user_pref("network.trr.mode", 5);
user_pref("extensions.formautofill.addresses.enabled", false);
user_pref("extensions.formautofill.creditCards.enabled", false);

user_pref("signon.autofillForms", false);
user_pref("signon.generation.enabled", false);
user_pref("signon.firefoxRelay.feature", "disabled");
user_pref("signon.management.page.breach-alerts.enabled", false);
user_pref("signon.rememberSignons", false);

// dont let sites ask for these at all, 2=deny
user_pref("permissions.default.desktop-notification", 2);
user_pref("permissions.default.geo", 2);
// 0=Allowed, 1=Blocked, 5=All Blocked
user_pref("media.autoplay.default", 5);
user_pref("toolkit.telemetry.reportingpolicy.firstRun", false);
user_pref("browser.contentblocking.category", "strict");
user_pref("browser.toolbars.bookmarks.visibility", "never");
user_pref("browser.bookmarks.restore_default_bookmarks", false);
user_pref("browser.tabs.inTitlebar", 1);
user_pref("network.dns.disablePrefetch", true);
// Whether we ignore less restricted referrer policies for top navigations.
user_pref("network.http.referer.disallowCrossSiteRelaxingDefault.top_navigation", true);
// When you hover over a link or start typing a URL, Firefox proactively connects to the linked server, anticipating that you'll visit the site in order to reduce loading time.
// This disables that feature.
user_pref("network.http.speculative-parallel-limit", 0);
user_pref("network.prefetch-next", false);

user_pref("privacy.annotate_channels.strict_list.enabled", true);
// https://firefox-source-docs.mozilla.org/toolkit/components/antitracking/anti-tracking/bounce-tracking-protection/
user_pref("privacy.bounceTrackingProtection.mode", 1);
user_pref("privacy.clearOnShutdown_v2.formdata", true);
user_pref("privacy.fingerprintingProtection", true);
user_pref("privacy.globalprivacycontrol.enabled", true);
user_pref("privacy.history.custom", true);
user_pref("privacy.query_stripping.enabled", true);
user_pref("privacy.query_stripping.enabled.pbmode", true);
user_pref("privacy.trackingprotection.allow_list.convenience.enabled", false);
user_pref("privacy.trackingprotection.consentmanager.skip.pbmode.enabled", false);
user_pref("privacy.trackingprotection.emailtracking.enabled", true);
user_pref("privacy.trackingprotection.enabled", true);
user_pref("privacy.trackingprotection.socialtracking.enabled", true);
