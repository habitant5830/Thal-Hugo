+++
title = "Browser Fingerprinting: How Websites Recognise Your Browser"
date = 2026-12-04
categories = ["Privacy & Security"]
tags = ["PRIVACY"]
aliases = ["/posts/browser-fingerprinting.html"]
+++

Websites do not need cookies or account logins to distinguish one browser from another. A combination of browser settings, device characteristics, and rendering behaviour can create a recognisable pattern known as a **browser fingerprint**.

Fingerprinting is used for purposes such as fraud prevention, security, analytics, and advertising. However, it can also enable persistent tracking without relying on conventional identifiers such as cookies. Understanding what information browsers expose—and how that information can be combined—is essential to understanding this privacy risk.

## What Is Browser Fingerprinting?

Browser fingerprinting is a technique that identifies or distinguishes browsers by collecting multiple characteristics and combining them into a profile.

These characteristics can include:

- Browser and operating system information.
- Screen dimensions and display characteristics.
- Language and timezone settings.
- Available fonts and browser features.
- Graphics and audio rendering behaviour.
- Hardware capabilities exposed through browser APIs.

Individual attributes are rarely sufficient to identify a browser. Their combined configuration can be more distinctive, especially when uncommon settings or hardware characteristics are involved.

Unlike cookies, fingerprinting does not depend on storing a conventional identifier in the browser. Instead, a website can reconstruct a similar collection of signals during subsequent visits and attempt to recognise the same browser.

## How Is Fingerprinting Collected?

Websites can obtain browser and device information through several interfaces. JavaScript makes many of these measurements possible, but fingerprinting is not limited to JavaScript. Some characteristics are visible through network protocols and other parts of the connection.

### Canvas fingerprinting

HTML Canvas allows websites to draw text and graphics directly in the browser. The resulting image can vary slightly depending on the browser, operating system, graphics stack, fonts, and rendering configuration.

A fingerprinting script can draw a predefined image, read its pixel data, and derive a value from the result. Differences in text rendering, anti-aliasing, and graphics processing can contribute to a distinguishable output.

Canvas fingerprinting does not reveal a complete hardware specification. It uses rendering differences as one signal among many.

### WebGL and graphics fingerprinting

WebGL is a browser API for rendering interactive 2D and 3D graphics through a graphics processing unit (GPU).

Websites can inspect certain graphics capabilities and, where permitted, obtain information about the graphics implementation. They can also render predefined scenes and measure differences in the resulting output.

These differences can reflect the GPU, graphics driver, operating system, browser implementation, and rendering configuration. Browser privacy protections may restrict or modify some of the information exposed through these interfaces.

### WebGPU fingerprinting

WebGPU is a modern browser API that provides access to GPU-accelerated graphics and computation. It exposes device capabilities and allows applications to perform more advanced operations than traditional WebGL workloads.

Its capabilities introduce additional fingerprinting surfaces. Researchers have demonstrated that GPU execution behaviour and hardware-specific characteristics can help distinguish devices. The degree of exposure depends on the browser implementation and its privacy protections.

WebGPU is not inherently a tracking mechanism. It is a legitimate technology for graphics, computation, and other demanding web applications. Its privacy implications arise from the characteristics that websites can measure.

### Audio fingerprinting

The Web Audio API allows websites to generate and process audio within the browser. Its processing behaviour can differ across combinations of browsers, operating systems, and audio implementations.

A script can generate a predefined audio signal, process it through audio nodes, and examine the resulting output. Small differences in numerical processing can contribute to an audio fingerprint.

This does not require recording the user's microphone or listening to their surroundings. Audio fingerprinting can use generated audio processed entirely within the browser.

### Font fingerprinting

Installed fonts can contribute to browser fingerprinting because different systems have different font collections.

A website may test whether particular fonts are available by comparing the dimensions of rendered text against expected measurements. If a font is installed, the resulting text dimensions may differ from the fallback font.

The collection of available fonts can provide another distinguishing signal. Modern privacy-focused browsers may restrict font enumeration or standardise which fonts are available to websites.

### Other browser and device signals

Fingerprinting can combine many additional characteristics beyond graphics, fonts, and audio:

- **Browser configuration:** User-agent information, supported features, language preferences, and browser behaviour.
- **Hardware capabilities:** Coarse information such as available processor concurrency, device memory, and graphics capabilities, where exposed by the browser.
- **Display characteristics:** Screen dimensions, available display area, colour depth, and pixel density.
- **Timezone and locale:** Regional settings, preferred languages, and timezone information.
- **Interaction and timing:** Differences in how a device performs certain operations can provide additional signals.

Websites generally do not receive unrestricted access to every system property. Browser APIs expose specific information, often with restrictions or reduced precision. Installed extensions, for example, are not normally presented as a complete readable list to every website, although some extensions may be detectable through indirect signals.

## Fingerprinting Beyond JavaScript

JavaScript is an important source of browser fingerprinting signals, but it is not the only one. Network connections can also expose characteristics of the software establishing them.

For example, TLS clients can differ in their supported cipher suites, extensions, and the order in which connection parameters are presented. These characteristics can contribute to a TLS fingerprint.

Unlike Canvas or WebGL measurements, TLS fingerprinting takes place at the network layer. It does not require a website to execute JavaScript in the browser.

This distinction matters because disabling JavaScript does not eliminate every form of browser or device fingerprinting.

## How Fingerprints Are Used for Tracking

A fingerprint is not necessarily a permanent or globally unique identifier. It is better understood as a collection of signals that can help a service distinguish one browser from others.

When a browser revisits a website, the service may collect similar characteristics and compare them with previously observed profiles. If enough signals match, it may infer that the same browser has returned.

Third-party tracking services can potentially use these signals across different websites when their code is present on those sites and the relevant data can be associated. Cross-browser or cross-device identification is also possible in some circumstances, but it is not guaranteed by fingerprinting alone.

Fingerprinting can be combined with cookies, account activity, IP addresses, and other identifiers to strengthen recognition. A VPN changes the public IP address visible to websites, but it does not automatically change the browser characteristics used for fingerprinting.

## Why Reduce Browser Fingerprinting?

Fingerprinting can make it harder to limit tracking through conventional browser controls. Clearing cookies or opening a private browsing window does not necessarily change the characteristics exposed by the browser.

The objective of fingerprinting protection is not necessarily to hide every device attribute. It is to reduce the amount of distinguishing information available and make the browser less unique among other users.

This is an important distinction. Returning random values for every request can make a browser appear more unusual. Effective protection often relies on standardising information or reducing the precision of exposed values rather than indiscriminately spoofing everything.

## Reducing Fingerprinting Exposure

### Browser-level protection

Browser-level protections are generally more effective than relying entirely on extensions because the browser controls the APIs and information exposed to websites.

Some browsers are designed with fingerprinting resistance as a central privacy feature:

- **Tor Browser:** Designed to make users more indistinguishable by standardising browser characteristics, restricting information exposure, and using measures such as letterboxing and first-party isolation.
- **Mullvad Browser:** Uses privacy protections developed through the Tor Browser project, but does not route traffic through the Tor network by default. It is designed to reduce fingerprinting and tracking.
- **Firefox:** Provides Enhanced Tracking Protection, including protection against known fingerprinters and measures that limit information exposed to suspected fingerprinters.
- **Brave:** Includes built-in fingerprinting protection. Its approach includes introducing controlled randomness to certain browser signals, with additional protections for graphics-related fingerprinting.
- **LibreWolf:** A Firefox-based browser with privacy and security-oriented defaults. Its configuration can reduce fingerprinting exposure, although its protections should not be assumed to be identical to Tor Browser's.

No browser makes fingerprinting impossible. Their approaches differ in how they restrict, standardise, or modify information, and stronger protections can sometimes affect website compatibility.

### Content blockers and script restrictions

Extensions can provide another layer of protection, particularly against known tracking scripts and third-party requests.

- **uBlock Origin:** A broad-spectrum content blocker that can block known tracking domains, scripts, and network requests. It is useful for reducing exposure to known tracking infrastructure, but it is not a complete fingerprinting defence.
- **NoScript:** Allows users to restrict JavaScript and other active content on a per-site basis. This can reduce some fingerprinting opportunities, but it may also break website functionality and cannot prevent passive network-level fingerprinting.

These tools have different purposes. A content blocker can prevent known tracking resources from loading, while script restrictions can limit certain browser API measurements. Neither replaces browser-level fingerprinting resistance.

### Browser configuration

Firefox users who want additional control can examine projects that provide privacy-oriented configuration:

- [Betterfox](https://github.com/yokoffing/Betterfox)
- [Phoenix](https://github.com/celenityy/Phoenix)
- [Arkenfox](https://github.com/arkenfox/user.js/)

These projects modify browser preferences and may introduce compatibility or usability trade-offs. They should be reviewed before installation rather than applied as unexplained collections of settings.

## Testing Browser Fingerprinting

Several websites demonstrate what information a browser exposes and how distinguishable its configuration may be. These tests are useful for understanding fingerprinting, but their results should not be interpreted as definitive measurements of anonymity or security.

- [Cover Your Tracks](https://coveryourtracks.eff.org/) — examines browser tracking protection and fingerprint distinguishability.
- [Am I Unique?](https://amiunique.org/) — demonstrates how browser attributes can be combined into fingerprints and compared with other visitors.
- [CreepJS](https://abrahamjuliot.github.io/creepjs/) — provides a more technical examination of browser properties, inconsistencies, and fingerprinting signals.

A test result is only a snapshot of the browser and environment being tested. It does not establish that a browser is anonymous, that a particular service is tracking you, or that your fingerprint will remain unchanged.

## Conclusion

Browser fingerprinting demonstrates that privacy risks extend beyond cookies and IP addresses. A combination of browser, software, hardware, and network characteristics can help services recognise a browser across visits.

Reducing fingerprinting exposure requires more than changing an IP address or installing an extension. Browser-level protections, standardised configurations, and limiting unnecessary tracking resources provide a more practical approach.

The objective is not to become invisible to every website. It is to reduce unnecessary information exposure and make persistent identification more difficult.
