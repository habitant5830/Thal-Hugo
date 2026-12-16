+++
title = "Why Modern Web is So Heavy?"
date = 2026-12-03
categories = ["Web & Networks"]
tags = ["ENSHITTIFICATION"]
aliases = ["/posts/bloated-web.html"]
+++

Modern websites have become increasingly resource-heavy, even when their actual purpose is relatively simple. This is particularly noticeable on older computers and devices with limited RAM. A simple browsing session can consume substantial memory, cause slow response times, and sometimes freeze the entire browser.

These problems are often blamed on the browser, processor, available memory, or network connection. However, the way websites are built is another major factor. Excessive JavaScript, third-party services, oversized media, and unnecessary background processes can make even a simple website demanding to load and operate.

## Excessive JavaScript

HTML traditionally handled the structure of a webpage, CSS controlled its appearance, and JavaScript provided additional functionality when required. A simple informational website did not need large amounts of executable code to display its content.

Modern websites frequently depend on large JavaScript frameworks, third-party libraries, advertising systems, analytics, tracking scripts, and interactive components. Some also load additional code for recommendations, automated features, and AI integrations.

Consequently, loading a simple recipe website can involve downloading and executing scripts that have little to do with displaying the recipe itself. These scripts consume processing time and memory, introduce additional network requests, and can delay the appearance of the actual content.

## Oversized Images and Media

Images are another source of unnecessary resource consumption. Some websites deliver oversized, poorly compressed, or unnecessarily animated media instead of appropriately optimized resources.

Large images consume bandwidth during download and memory during decoding. Their dimensions matter as much as their compressed file size. An image several thousand pixels wide can require substantial memory even when displayed inside a small container.

Autoplay videos, animated graphics, and embedded media introduce additional downloads and decoding work. Loading resources that are not immediately visible increases consumption without providing an immediate benefit.

Proper image compression, responsive image sources, and lazy loading can reduce unnecessary transfers. Media should be delivered according to its actual display requirements rather than its maximum available resolution.

## Advertising, Tracking, and Analytics

Advertising and tracking systems add another layer of unnecessary activity to modern websites. A single page can communicate with multiple advertising networks, analytics providers, and external tracking services.

These services may load additional JavaScript, perform advertising requests, measure user interactions, and communicate with external servers. The resulting activity increases network usage, processing requirements, and memory consumption.

Some advertising systems also dynamically load content according to user profiles, location signals, and advertising auctions. Consequently, the resources downloaded by the same website can differ between browsing sessions.

Content blockers can prevent many unnecessary requests before they reach the browser. This reduces network activity and prevents some third-party scripts from executing.

## Too Many Browser Extensions

Browser extensions provide additional functionality, but they also introduce code, permissions, and background activity. Depending on their implementation, extensions can consume memory and processing resources while browsing.

Some extensions operate only on specific websites, while others inspect requests or modify content across multiple websites. Content blockers, password managers, security tools, and customization extensions can therefore contribute to the browser's overall resource usage.

Installing multiple extensions that perform similar functions creates unnecessary overlap. Several advertising and tracking blockers, for example, may duplicate functionality already provided by a single well-maintained content blocker.

Reduce the number of installed extensions and retain only those that provide functionality actually required. An extension being available or regularly updated does not automatically make it necessary.

## Unnecessary AI Integrations

AI features are increasingly integrated into websites, browsers, extensions, and operating systems. Not every integration provides functionality necessary for the primary purpose of the software.

Embedded AI assistants and chat interfaces can introduce additional scripts, network requests, and background processes. Locally executed AI models can consume substantial RAM, CPU, and GPU resources. Remote AI services perform most model computation on external infrastructure, but still require network communication and client-side processing.

AI infrastructure also has environmental costs, including electricity and water consumption associated with data centres. These costs extend beyond the resources consumed by an individual browser session.

Avoid unnecessary AI integrations and disable optional features that are not required. Conventional software alternatives remain sufficient for many ordinary tasks.

## Reducing Web Bloat

Website developers are responsible for resource-efficient implementation, but users can reduce some unnecessary activity through browser configuration, selective blocking, and careful software choices.

## Browser Recommendations

Changing browsers will not automatically make every website lightweight. The browser still has to process the resources delivered by the website. However, browser defaults, built-in blocking, extension support, and privacy configurations can influence how much unnecessary activity reaches the device.

### 1\. LibreWolf

- Firefox-based browser with privacy-oriented defaults and reduced integration with external services.
- Includes uBlock Origin and strict tracking protection, reducing the need for additional content-blocking extensions.
- Suitable as a general-purpose browser for users who prefer stronger privacy defaults.
- Updates are distributed separately from Firefox, so the installed package must be kept current.

### 2\. Firefox with Betterfox or Arkenfox

- Provides a configurable Firefox installation with control over privacy, tracking protection, and browser behaviour.
- Betterfox provides a collection of performance, privacy, and usability-oriented configuration changes.
- Arkenfox provides a stricter and more extensive privacy configuration intended for technically experienced users.
- Use one configuration approach rather than combining conflicting preference files.

### 3\. Brave

- Chromium-based browser with built-in Shields for blocking advertisements, trackers, and selected fingerprinting techniques.
- Provides content filtering without requiring a separate ad-blocking extension.
- Suitable for users who prefer Chromium compatibility and integrated blocking.
- Optional features should be reviewed and disabled when they are not required.

### 4\. Mullvad Browser

- Designed to reduce browser fingerprinting by making users' browser configurations more alike.
- Based on Firefox and developed in collaboration with the Tor Project.
- Suitable for users prioritizing fingerprinting resistance over convenience and broad customization.
- It does not route traffic through the Tor network. It is also not specifically designed as a lightweight browser for older hardware.

### 5\. Ungoogled Chromium

- Chromium-based browser with Google-specific web-service dependencies and integrations removed or disabled.
- Retains Chromium's rendering engine and general browsing experience.
- Suitable for technically experienced users who want Chromium without its usual Google integrations.
- Package availability and security-update delivery depend on the distribution and maintainer. Updates must be monitored carefully.

## Browser No-Go Zone

Not every browser advertised as privacy-focused or debloated provides a meaningful improvement. Avoid treating the following as automatic recommendations.

- **Unmodified Chrome and Edge:** Both provide strong browser security and compatibility, but their default ecosystems and integrations do not make them the primary choices in a privacy-oriented minimal setup.
- **Opera:** Additional browser features and services do not inherently reduce resource consumption. Evaluate its actual functionality and background activity instead of assuming it is lightweight.
- **Unofficial browser forks:** Do not install a modified browser simply because its description claims to remove AI, advertising, or bloat. Source availability, maintainers, release history, and timely security updates matter more than marketing claims.

These are not claims that the browsers are inherently unsafe. They simply are not preferred starting points for the configuration described in this article.

## Useful Browser Extensions

Extensions should solve specific problems. A small collection of tools with distinct functions is more useful than installing several extensions that attempt to perform the same task.

### 1\. uBlock Origin

- A general-purpose content blocker that filters advertisements, tracking requests, malicious domains, and selected unwanted page elements.
- Supports custom filters, dynamic filtering, and extensive configuration.
- Particularly useful on Firefox and compatible browsers. LibreWolf already includes it.
- Chrome users should understand that uBlock Origin Lite is a separate, more restricted Manifest V3 implementation. It is a useful alternative where the full extension is unavailable, but not an identical replacement.

### 2\. SponsorBlock

- Automatically skips sponsor segments, self-promotions, introductions, outros, and other selected sections within YouTube videos.
- Uses community-submitted timestamps rather than attempting to analyse and remove the video content itself.
- Provides configurable categories, allowing users to decide which segments should be skipped.
- A useful addition because it addresses a specific functionality that ordinary content blockers do not provide.

### 3\. Auto Tab Discard

- Automatically discards inactive tabs to reduce memory consumption.
- Discarded tabs can reload when opened again.
- Useful when many inactive tabs contribute to memory pressure.
- Check the browser's built-in memory-saving features before installing an additional extension.

### 4\. NoScript

- Provides granular control over JavaScript and other active website content.
- Scripts can be blocked by default and selectively permitted for individual domains.
- Useful for users who understand script dependencies and are prepared to manage permissions.
- Can break website functionality and requires ongoing manual configuration. It is not necessary for ordinary browsing.

### 5\. Unhook or UnTrap

- Provides controls for hiding distracting elements on YouTube, including recommendations, Shorts, comments, and other interface components.
- Useful when the objective is to simplify the YouTube interface rather than block network requests.
- Choose one according to the required features instead of installing multiple interface-modification extensions.

## Extensions to Skip

An extension being maintained does not automatically make it a necessary addition. Some tools overlap with functionality already provided by a good content blocker or the browser itself.

- **Privacy Badger:** Uses behavioural tracker detection, which is a distinct approach, but its blocking functionality overlaps with uBlock Origin and its filter lists. It is not a necessary default addition to a minimal uBlock Origin setup.
- **Decentraleyes and LocalCDN:** Attempt to replace supported external CDN resources with local copies. Their coverage is limited to resources they recognize, and they are not general-purpose tracking blockers or essential performance tools.
- **Privacy Possum:** Do not include it in a default extension stack without establishing that the current version is maintained, compatible, and provides a distinct benefit.
- **Multiple advertising blockers:** Installing several general-purpose blockers creates overlapping functionality and can complicate troubleshooting. Choose one primary blocker.

These tools should not be treated as malicious simply because they are unnecessary in a particular setup. The objective is to avoid redundant software, not to maximize the number of extensions installed.

## Conclusion

Modern websites increasingly carry resources unrelated to their primary content. Excessive JavaScript, advertising infrastructure, tracking systems, oversized media, and unnecessary integrations contribute to a web that demands more resources than its actual functionality requires.

Older hardware makes these problems particularly noticeable, but resource efficiency benefits every device. Reducing unnecessary dependencies and background activity should be part of website development rather than an additional burden placed on users.
