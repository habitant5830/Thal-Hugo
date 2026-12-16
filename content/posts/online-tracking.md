+++
title = "Online Tracking Explained"
date = 2026-12-08
categories = ["Privacy & Security"]
tags = ["PRIVACY"]
aliases = ["/posts/online-tracking.html"]
+++

Online tracking is no longer limited to cookies. Websites and embedded services can use browser storage, tracking redirects, URL parameters, network information, and browser characteristics to recognise returning visitors and connect activity across different websites.

These methods do not all work in the same way. Some store identifiers on the device, others rely on information exposed during browsing, and some depend on third-party services embedded in websites.

Browser privacy protections have made several traditional tracking techniques less effective. However, tracking has adapted through different storage mechanisms, first-party integrations, and server-side data collection.

This article examines the main techniques used for online tracking, how they work, and which protections can reduce their effectiveness.

## 1\. First-Party and Third-Party Cookies

Cookies are small pieces of data stored by a website in the browser. They support ordinary functions such as login sessions, shopping carts, preferences, and security checks.

A **first-party cookie** is associated with the website being visited. A **third-party cookie** is associated with another site or service embedded in that page, such as an advertising network or social media widget.

Third-party cookies have historically allowed advertising companies to recognise the same browser across unrelated websites. This makes it possible to connect browsing activity and build advertising profiles.

First-party cookies are not inherently cross-site trackers. However, a company operating across multiple websites can recognise users through its own services, embedded resources, account systems, and other shared identifiers.

For example, an embedded service may recognise a visitor who is already signed in to that service. Whether this information is available depends on how the integration works and the browser's privacy restrictions. Merely displaying a social media icon does not automatically transmit a user's identity.

Modern browsers increasingly restrict cross-site cookies. Firefox uses Total Cookie Protection to isolate cookie storage by website, while Safari applies its own tracking prevention system. Chrome's third-party cookie behaviour differs and should not be assumed to provide the same default protection. [MDN documents the differences between browser implementations.](https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies)

## 2\. Browser Fingerprinting

Browser fingerprinting identifies or recognises a browser through characteristics exposed by its environment. These can include browser configuration, screen dimensions, graphics capabilities, fonts, and other device signals.

Unlike cookies, fingerprinting does not require a persistent identifier to be stored in the browser. A website can collect available signals and compare the resulting fingerprint with observations from previous visits.

Fingerprints are not necessarily unique or permanent. They can change, overlap with other users, and become less useful when browsers standardise or restrict exposed information. Nevertheless, fingerprinting can help connect browsing sessions even after cookies have been cleared.

> Read the dedicated article: [**Browser Fingerprinting**](/posts/browser-fingerprinting.html).

## 3\. Browser Storage and Cache Tracking

Cookies are only one way websites can store information in a browser. Other mechanisms include Local Storage, IndexedDB, Service Workers, and the HTTP cache.

These technologies have legitimate purposes, such as saving application settings, storing offline data, and improving loading performance. However, they can also retain identifiers that help a website recognise a returning visitor.

### Evercookies

Evercookies are a tracking approach that attempts to store the same identifier across multiple browser storage mechanisms. If a user deletes one copy but another remains, a website may be able to restore the identifier.

This does not make an identifier literally impossible to remove. Clearing the relevant site data, restricting storage, or using isolated browser profiles can disrupt the process.

### ETag Tracking

HTTP ETags are normally used to validate cached resources. A server can assign an identifier to a resource, and the browser sends that value back when checking whether its cached copy is still current.

In a tracking scenario, a server could abuse this mechanism by assigning values that help recognise returning browsers. Because ETags are part of HTTP caching rather than the cookie system, deleting cookies alone may not remove every cached identifier.

ETags are not inherently tracking tools. They are a standard web performance mechanism that can be misused. [MDN explains their intended role in HTTP caching.](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/ETag)

## 4\. URL Parameters and Link Tracking

Websites and advertising platforms often attach identifiers or campaign information to URLs. These parameters can record where a visitor came from, which advertisement they clicked, or which campaign generated a visit.

For example, URLs may contain parameters such as `utm_source`, `gclid`, or other platform-specific identifiers.

When a link is shared or followed, these values can be passed to the destination website. If the destination recognises the identifier, it may associate the visit with an earlier interaction.

This technique is often called link decoration. It can support legitimate advertising measurement, but it can also carry identifiers between websites and services.

URL-cleaning features in browsers and extensions can remove known tracking parameters. However, removing parameters indiscriminately can break legitimate links or remove information required by a website.

## 5\. Bounce Tracking

Bounce tracking uses redirects to make a tracking domain appear briefly between the website a person visits and the destination they intended to open.

During this short visit, the intermediary domain can store or update an identifier using first-party storage. The browser then redirects to the destination, often without the user noticing the intermediary page.

This technique can bypass ordinary third-party cookie restrictions because the tracking domain temporarily becomes the first-party website.

Browsers have developed specific protections against this behaviour. Firefox includes Bounce Tracking Protection, and Chromium-based browsers support bounce tracking mitigations under applicable privacy settings. These systems detect suspicious redirect behaviour and can remove associated site data. [MDN explains how bounce tracking protections work.](https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Bounce_tracking_mitigations)

## 6\. CNAME Cloaking

CNAME cloaking is a technique that disguises a third-party tracking service behind a subdomain of the website being visited.

For example, `metrics.example.com` may appear to belong to `example.com`, while its DNS configuration points to infrastructure operated by an external analytics provider.

Because the tracking request appears to use a first-party subdomain, basic third-party domain blocklists may fail to recognise it. Depending on the configuration, the external service may also receive information normally associated with the first-party context.

Protection varies between browsers and content blockers. uBlock Origin supports CNAME uncloaking on Firefox, while DNS-based filtering services and other blockers may use maintained lists to identify known cloaked trackers. No single filter list detects every implementation. [uBlock Origin documents its canonical-name uncloaking feature.](https://github.com/gorhill/uBlock/wiki/Dashboard%3A-Settings)

## 7\. Login and Account-Based Tracking

A browser can expose information about a user's interaction with external services through embedded content, account integrations, and authentication systems.

For example, a website may load a third-party video, social media widget, or advertising resource. If the browser permits the relevant service to access its existing session or account context, that service may recognise the visitor.

This is sometimes discussed as login fingerprinting. It should not be confused with a universal technique that can reliably inspect every account a person uses. Modern browser restrictions, storage partitioning, and changes to embedded authentication flows limit what external websites can learn.

Account-based recognition can still be significant when a person uses the same service across multiple websites or remains signed in while interacting with embedded third-party content.

## 8\. Advertising and Browser-Mediated Tracking APIs

Advertising companies need ways to measure campaign performance, recognise audiences, and decide which advertisements to display. Traditionally, third-party cookies and shared identifiers played a major role in these processes.

Google introduced its Privacy Sandbox initiative as an attempt to develop browser-mediated alternatives to some forms of cross-site advertising and measurement. Proposed technologies included the Topics API, Protected Audience, and Attribution Reporting.

These technologies attempted to preserve advertising functionality while reducing direct access to individual browsing histories. They were not all equivalent to traditional tracking cookies, and their privacy implications varied.

As of November 2026, Google lists Topics, Protected Audience, and Attribution Reporting among the Privacy Sandbox technologies that have been deprecated and removed from Chrome. The initiative should therefore not be described as an active, universal replacement for third-party cookies. [Google's feature status page provides the current implementation status.](https://privacysandbox.google.com/overview/status)

## Reducing Online Tracking

No single extension, browser setting, or DNS resolver blocks every tracking method. A practical approach combines browser protections with sensible separation of browsing sessions.

- **Use a privacy-conscious browser:** Firefox with Enhanced Tracking Protection, Brave, and other privacy-focused browsers provide protections against different forms of cross-site tracking.
- **Enable storage isolation:** Features such as Firefox Total Cookie Protection restrict the ability of embedded services to reuse storage across unrelated websites.
- **Use a content blocker:** uBlock Origin can block known advertising, analytics, and tracking requests. Keep its filter lists updated.
- **Separate accounts:** Use different browser profiles or containers for unrelated services. This reduces the sharing of cookies, storage, and login sessions between them.
- **Limit third-party content:** Avoid loading unnecessary social widgets, embedded media, and external scripts when they are not needed.
- **Clean tracking parameters:** Use browser features or extensions that remove recognised tracking parameters from URLs.
- **Review permissions and site data:** Periodically remove unnecessary website permissions and stored data.

Browser isolation is particularly useful for separating account sessions. However, it does not automatically create completely different identities. Network information, browser characteristics, and account activity can still provide ways to correlate sessions.

A VPN changes the public IP address visible to websites, but it does not remove cookies, prevent account-based recognition, or eliminate browser fingerprinting. DNS filtering can block known tracking domains, but it cannot inspect every identifier or tracking method operating within a browser.

## Conclusion

Online tracking is not a single technology. It is a collection of methods that use browser storage, redirects, embedded services, identifiers, and exposed device characteristics to recognise visitors and connect browsing activity.

Browser privacy protections have reduced the effectiveness of several traditional techniques, but they have not eliminated tracking. Some methods remain useful for legitimate website functions, while others are designed to collect information beyond what users reasonably expect.

The most effective defence is not relying on one tool. It is limiting unnecessary third-party access, isolating unrelated browsing sessions, and using browser protections that restrict how websites store and share information.
