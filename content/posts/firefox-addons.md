+++
title = "Firefox Add-ons: Privacy and Customization"
date = 2026-12-05
categories = ["Privacy & Security"]
tags = ["RECOMMENDATION"]
aliases = ["/posts/firefox-addons.html"]
+++

Firefox provides a flexible browsing environment with support for extensions, custom settings, and user-controlled privacy features. Its default configuration is sufficient for ordinary browsing, but extensions can provide additional control over content, functionality, and accessibility.

The following selection covers content blocking, website customization, accessibility, and browser utilities. These extensions serve different purposes; installing all of them is neither necessary nor recommended.

## Content Blocking

### [uBlock Origin](https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/)

uBlock Origin is a free and open-source content blocker that filters network requests and cosmetic page elements. It can block advertising, tracking scripts, and other unwanted resources using filter lists maintained by the project and its contributors.

Its filtering capabilities extend beyond conventional advertising removal. Users can apply custom filters, inspect blocked requests, remove individual page elements, and adjust filtering rules for specific websites.

- Network-level filtering through filter lists.
- Cosmetic filtering and element removal.
- Custom filter rules and filter subscriptions.
- Optional blocking of remote fonts and media resources.
- Controls for JavaScript and other resource types.
- Dynamic filtering for users who need more granular control.

uBlock Origin is designed to perform content filtering with relatively low resource overhead. Its advanced settings provide considerable control, although they require some understanding of filtering rules.

Chromium's transition to Manifest V3 restricted the capabilities available to traditional extensions such as uBlock Origin. The Firefox extension remains a suitable option for users who want its full filtering functionality. Brave also provides built-in content blocking through Shields, so installing another blocker there is not automatically necessary.

### [SponsorBlock](https://addons.mozilla.org/en-US/firefox/addon/sponsorblock/)

SponsorBlock skips selected segments within YouTube videos. Unlike conventional ad blockers, it operates on video segments submitted by contributors rather than blocking network advertisements.

Its community-maintained database identifies sections such as:

- Sponsored segments.
- Self-promotion.
- Intro and outro sequences.
- Interaction reminders and subscription requests.
- Recaps, previews, and other optional segments.

Users can choose which categories to skip and configure the action applied to each category. Markers also appear on the video progress bar, allowing segments to be identified before playback reaches them.

Because submissions are community-maintained, segment accuracy and coverage can vary. SponsorBlock is therefore best understood as a collaborative filtering system rather than an automatic detector of every unwanted segment.

## Website and Platform Customization

### [AI Block for YouTube](https://addons.mozilla.org/en-US/firefox/addon/ai-channel-blocker-for-youtube/)

AI-generated content and AI-related features have become increasingly visible across online platforms. YouTube recommendations, search results, and homepages can contain content identified as AI-generated.

AI Block for YouTube provides a way to filter content flagged as AI-generated. It uses user-submitted classifications to identify videos and allows users to hide them or display a warning instead.

The extension's usefulness depends on its community-maintained classifications. A video that has not been flagged may still appear, and classifications may not always be accurate.

**Limitation:** The original version described here supports long-form videos but does not support YouTube Shorts. Check the extension's current documentation for compatibility changes.

### [Disable AI](https://addons.mozilla.org/en-US/firefox/addon/disable-ai/)

Disable AI targets AI-related features integrated into search engines and other websites. Depending on the supported service, it can hide or disable interface elements associated with AI summaries and generated search responses.

Its purpose is interface control rather than comprehensive blocking of AI systems. It does not prevent websites from using AI on their servers, nor does hiding an AI feature necessarily stop the underlying service from processing data.

Some search engines also provide native settings for disabling or reducing AI-related features. Where those controls are available, using them may be preferable to installing another extension.

### [YouTube Tweaks](https://addons.mozilla.org/en-US/firefox/addon/youtube-tweaks/)

YouTube Tweaks provides additional controls over the layout and behaviour of YouTube. It allows users to modify parts of the interface that are otherwise difficult to customise through the platform's standard settings.

Its available controls include:

- Changing the number of videos displayed per row.
- Customising video grid layouts.
- Hiding Shorts, mixes, playlists, and recommendations.
- Modifying homepage elements.
- Adjusting audio-track behaviour.

Features are disabled by default, allowing users to enable only the modifications they need. Its settings overlap with other YouTube customisation extensions, so using multiple extensions for the same purpose may introduce unnecessary complexity.

## Browser Customization

### [Tampermonkey](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)

Tampermonkey is a userscript manager. It allows scripts to run on selected websites, modifying page behaviour or adding functionality that is not available by default.

Userscripts can modify website interfaces, automate repetitive actions, and add small features to existing services. Tampermonkey provides an interface for installing, editing, enabling, disabling, and managing these scripts.

Scripts can be discovered through repositories such as [Greasy Fork](https://greasyfork.org/), [OpenUserJS](https://openuserjs.org/), and [GitHub](https://github.com/).

Userscripts can access and modify website content, so their permissions and source code deserve attention. A script should not be installed simply because it has a large number of downloads or positive ratings. Review its source and trust the maintainer before granting it access to websites.

### [Chrome Mask](https://addons.mozilla.org/en-US/firefox/addon/chrome-mask/)

Some websites provide different functionality depending on the browser's user-agent string. In certain cases, a website may incorrectly identify Firefox as unsupported or serve a different interface.

Chrome Mask changes the browser identity presented to selected websites so that they identify it as Chrome. This can help with specific compatibility problems, although changing the user-agent does not make Firefox behave like Chromium.

It should be enabled selectively rather than applied globally. Browser identification is only one part of compatibility; websites may still depend on APIs or behaviours that Firefox does not implement in the same way.

### [StreetPass for Mastodon](https://addons.mozilla.org/en-US/firefox/addon/streetpass-for-mastodon/)

StreetPass helps discover Mastodon profiles encountered while browsing the web. It identifies links that Mastodon users have added to their personal websites as profile verification links.

When a supported link is detected, the extension can add the associated profile to a local collection. Users can then review the collected profiles instead of manually searching for each account.

The discovery process depends on websites containing the appropriate Mastodon verification links. It is not a general profile discovery service and cannot identify every Mastodon account encountered online.

## Accessibility and Media Utilities

### [Read Aloud](https://addons.mozilla.org/en-US/firefox/addon/read-aloud/)

Read Aloud converts webpage text into speech. It can be useful when reading long documents, articles, and other text-heavy pages is inconvenient or when listening is preferable to reading on screen.

The extension supports different text-to-speech voices, including voices provided by the browser and supported external services. Available voices and functionality depend on the selected provider and configuration.

Common use cases include:

- Articles and news websites.
- Online publications and documentation.
- Books and long-form text.
- Educational materials and textbooks.

When using cloud-based speech services, webpage text may be sent to an external provider for processing. Users handling sensitive material should review the extension's privacy practices and selected voice provider.

### [Video DownloadHelper](https://addons.mozilla.org/en-US/firefox/addon/video-downloadhelper/)

Video DownloadHelper detects supported media resources on webpages and provides options for downloading them. It can also support format conversion and audio extraction, depending on the media source and available components.

Its described functionality includes:

- Detecting supported video and audio resources.
- Downloading media from compatible websites.
- Saving supported video formats for offline viewing.
- Extracting audio from supported media.
- Converting media into other formats when supported.

Compatibility varies by website, streaming method, and media protection. Not every video can be downloaded, and some functionality may require additional software. Downloading media should also comply with the applicable copyright rules and the terms of the source service.

## Choosing Extensions Carefully

Extensions expand browser functionality, but each additional extension introduces code that must be maintained and may request access to browsing data. Installing more extensions does not automatically produce a more private or capable browser.

Prefer extensions that solve a specific problem. Avoid overlapping content blockers, unnecessary customisation tools, and extensions whose maintenance or permissions cannot be adequately assessed.

Browser extensions should be reviewed periodically. Remove those that are no longer needed, check for updates, and examine permission changes when an extension is updated.
