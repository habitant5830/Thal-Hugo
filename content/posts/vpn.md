+++
title = "VPNs: Network Privacy and Anonymity"
date = 2026-12-01
categories = ["Privacy & Security"]
tags = ["PRIVACY"]
aliases = ["/posts/vpn.html"]
+++

A significant amount of information about your internet activity is visible to the networks and services your traffic passes through. Your internet service provider can observe connection metadata, websites can identify visitors through IP addresses and browser characteristics, and applications may collect information about your device and behaviour.

A Virtual Private Network (VPN) addresses one specific part of this problem: network-level privacy. It encrypts traffic between your device and a VPN server, preventing your local network and internet service provider from directly inspecting most of the traffic contents. However, it does not make you anonymous or prevent every form of tracking.

## What Does a VPN Actually Do?

Without a VPN, your device communicates with websites and online services through your internet service provider. HTTPS encrypts the connection between your browser and a website, but your ISP can still observe connection metadata, including destination IP addresses, connection timing, and data volume. Depending on the DNS configuration, it may also be able to observe the domains you request.

When you connect to a VPN, your device establishes an encrypted tunnel to a VPN server. Your ISP can still see that you are communicating with a VPN server, but it generally cannot inspect the contents of the encrypted tunnel or directly identify the websites you visit from the traffic inside it.

The VPN server then forwards your requests to their destinations. Websites generally see the VPN server's public IP address instead of your original public IP address.

This changes who can observe parts of your network activity. Your ISP has less visibility into the traffic passing through the tunnel, while the VPN provider becomes a party you must trust.

## What Problems Can a VPN Help With?

### 1\. Public Wi-Fi and Local Network Observation

Public Wi-Fi networks in cafes, hotels, airports, and other shared environments introduce additional risks. An untrusted network operator or a nearby attacker may attempt to observe traffic, manipulate connections, or exploit poorly secured devices.

HTTPS already encrypts the connection between your browser and the website, protecting page contents and other sensitive information in transit. A VPN adds another layer by encrypting traffic between your device and the VPN server. This can reduce the information exposed to the local network, particularly when applications use connections that are not independently encrypted.

### 2\. Reducing ISP Visibility

Your internet service provider operates the connection between your network and the wider internet. Without a VPN, it can observe certain metadata about your connections, even when HTTPS protects the contents of your browsing sessions.

A VPN reduces this visibility by routing traffic through an encrypted tunnel. Your ISP can still identify the VPN connection, its timing, and the amount of data transferred, but it has less direct access to the destinations and contents of the traffic inside that tunnel.

This does not eliminate data collection by websites, applications, or other services. It changes what your ISP can observe at the network level.

### 3\. Masking Your Public IP Address

Websites and online services normally receive your public IP address when you connect to them. An IP address can reveal an approximate geographic location and may be used as one signal in tracking or identifying network activity.

A VPN replaces the public IP address visible to those services with the address of its VPN server. This can reduce direct exposure of your original IP address, but it does not hide your identity when you sign into accounts or allow websites to forget existing cookies and browser identifiers.

### 4\. Accessing Restricted Networks and Content

Some governments, internet service providers, workplaces, and institutions restrict access to particular websites or online services. A VPN can sometimes bypass these restrictions by routing traffic through a server in another location.

This is not guaranteed. Some networks block known VPN servers, and certain restrictions operate at the application or account level rather than through IP addresses. VPN use may also be restricted by local laws or service policies.

## What a VPN Cannot Protect Against

### 1\. Browser Fingerprinting and Online Tracking

Changing your IP address does not erase your browser identity. Websites can use cookies, logged-in accounts, browser characteristics, and fingerprinting techniques to recognise visitors across connections.

Information such as screen dimensions, installed fonts, browser configuration, and graphics capabilities can contribute to a browser fingerprint. A VPN does not prevent scripts from collecting these signals.

[Understanding Browser Fingerprinting](/posts/browser-fingerprinting.html)

### 2\. App-Level Location Collection

A VPN changes your public IP address, not your device's physical location. Applications with permission to access GPS, nearby networks, Bluetooth, or other location signals may still determine where you are.

Location information can also be inferred from activity, account details, and information shared with online services. A VPN cannot prevent an application from collecting data it is authorised to access.

[Understanding Location Tracking](/posts/location-tracking.html)

### 3\. Phishing, Malware, and Malicious Downloads

A VPN is not a substitute for antivirus software, safe browsing practices, or careful handling of downloads. It does not automatically identify phishing websites, remove malware, or make malicious files harmless.

Some VPN providers include optional DNS-based blocking for known malicious domains and advertising networks. These features can reduce exposure to certain threats, but they are not comprehensive security systems.

### 4\. Account-Based Identification

A VPN cannot make an account anonymous when you identify yourself by signing in. Websites can associate activity with an account through login sessions, cookies, and other identifiers regardless of the IP address being used.

If you use the same accounts across different VPN servers, those services can still recognise your activity as belonging to the same account.

## Choosing a VPN Provider

A VPN provider handles traffic that would otherwise pass directly through your ISP. Choosing one therefore requires more than comparing server counts, advertised speeds, or promotional discounts.

Evaluate providers using criteria that can be examined rather than relying on privacy slogans:

- **Logging policy:** Understand which connection, traffic, diagnostic, and account records are collected or retained.
- **Independent audits:** Check who conducted the audit, what systems were examined, when it took place, and whether the results are publicly available.
- **Open-source applications:** Public source code allows independent inspection, although it does not prove that every deployed component is secure.
- **Security features:** Look for a reliable kill switch, DNS leak protection, IPv6 support, and modern VPN protocols.
- **Ownership and jurisdiction:** Identify the company operating the service, its ownership structure, and the legal environment in which it operates.
- **Operational transparency:** Look for published security reports, incident disclosures, and clear explanations of how the infrastructure is managed.
- **Payment and registration:** Consider what personal information is required to create and maintain an account.

No single criterion proves that a provider is trustworthy. An audit only examines a particular scope at a particular point in time, and an open-source client does not make the provider's entire infrastructure transparent.

## VPN Providers Worth Examining

The following providers have published information about their privacy policies, applications, or security practices. They are examples to investigate, not guarantees of anonymity or a universal ranking. Features, policies, and audit coverage can change, so review their current documentation before subscribing.

### 1\. Mullvad VPN

[Mullvad](https://mullvad.net/) uses numbered accounts rather than requiring an email address or username during registration. It also supports cash payments by mail and several electronic payment methods.

Its published [no-logging policy](https://mullvad.net/en/help/no-logging-data-policy) describes the activity information it does not retain, including traffic, DNS requests, connection timestamps, and user IP addresses. It also explains the limited operational and payment information it may process.

Mullvad is particularly worth examining if minimising the personal information required to create an account is a priority.

### 2\. IVPN

[IVPN](https://www.ivpn.net/) does not require an email address during account registration. Its published privacy policy describes its approach to minimising account information and not retaining VPN activity logs.

IVPN supports multi-hop connections, which route traffic through more than one VPN server. This adds another network hop, but it should not be mistaken for complete anonymity.

Its audit history deserves careful examination. IVPN's [2026 audit announcement](https://www.ivpn.net/blog/annual-security-audit-scheduled-2026/) explains that its last dedicated no-logs audit was conducted in 2019. Its later audits have focused on other systems and services.

### 3\. Windscribe

[Windscribe](https://windscribe.com/) offers a free plan alongside its paid service. Its free allowance is limited by monthly data usage and server availability, making it more suitable for occasional use than unrestricted traffic.

The provider publishes information about its [free plan and privacy practices](https://windscribe.com/features/use-for-free) . It also provides configurable client features and applications for several platforms.

As with any freemium VPN, examine the data limits, account requirements, privacy policy, and funding model rather than assuming that a free service offers the same practical experience as a paid subscription.

### 4\. Proton VPN

[Proton VPN](https://protonvpn.com/) offers both free and paid plans. Its free plan provides unlimited bandwidth, but has limitations such as fewer server choices and one simultaneous connection.

Proton publishes its application source code and information about independent security audits. Its [feature documentation](https://protonvpn.com/features) describes its protocols, security features, and audit approach.

Proton also operates services such as Mail, Drive, and Calendar. Using several services from one provider may be convenient, but it also concentrates more of your digital activity within one account ecosystem. Whether that matters depends on your threat model and preference for separating services.

## Conclusion

A VPN is useful when you want to reduce the visibility of your network activity to your internet service provider or protect traffic from observation on an untrusted local network. It can also replace your public IP address with that of a VPN server and help bypass some network restrictions.

It does not prevent browser fingerprinting, account-based tracking, application-level data collection, phishing, or malware. It also introduces a new provider that must be trusted with your network connection.

A VPN should therefore be treated as one component of a broader privacy strategy, not as a complete privacy solution. Understand what it protects, what it cannot protect, and what information you are exchanging with the provider before deciding whether you need one.
