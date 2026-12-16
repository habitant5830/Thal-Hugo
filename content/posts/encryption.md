+++
title = "Encryption on the Modern Web: How It Works and What It Protects"
date = 2026-12-04
categories = ["Privacy & Security"]
tags = ["SECURITY"]
aliases = ["/posts/encryption.html"]
+++

Encryption is part of ordinary internet communication. Websites use it to protect connections, messaging applications use it to secure conversations, and operating systems use it to protect stored data. Despite its widespread use, encryption is often confused with anonymity, privacy, and general cybersecurity.

These concepts overlap, but they solve different problems. Understanding what encryption actually protects—and what it leaves exposed—is essential to understanding security on the modern web.

## What Is Encryption?

Encryption transforms readable information, known as **plaintext**, into an unreadable form called **ciphertext**. The transformation is performed using a cryptographic algorithm and a key. Someone with the appropriate key can decrypt the ciphertext and recover the original information.

Modern encryption does not depend on keeping the algorithm secret. Its security depends on the strength of the algorithm, the secrecy of the cryptographic keys, and how those keys are generated, stored, and used.

Encryption primarily provides confidentiality. Other cryptographic mechanisms, such as message authentication codes and digital signatures, provide integrity and authentication. Secure communication systems combine these mechanisms to establish trust between communicating devices.

## How Cryptographic Keys Work

A cryptographic key is a value used by an algorithm to encrypt or decrypt information. The key determines how the algorithm transforms the data. Without the required key, recovering the original information should be computationally infeasible when a secure algorithm is correctly implemented.

### Symmetric Encryption

Symmetric encryption uses the same secret key for encryption and decryption. Both parties must possess the key and keep it protected.

It is efficient and suitable for protecting large amounts of data. Algorithms such as AES are widely used in storage encryption and secure network protocols.

### Asymmetric Cryptography

Asymmetric cryptography uses a mathematically related pair of keys: a public key and a private key. The public key can be shared, while the private key must remain under its owner's control.

In public-key encryption, information encrypted with the recipient's public key can be decrypted using the corresponding private key. Other asymmetric operations, particularly digital signatures, use the private key to sign information and the public key to verify the signature.

These operations serve different purposes. Public-key encryption provides a way to establish confidential communication, while digital signatures help verify the origin and integrity of information.

### Why Both Are Used

Asymmetric cryptography is useful for establishing trust and exchanging key material, but it is generally more computationally expensive than symmetric encryption. Secure protocols therefore commonly combine both approaches.

A connection can use asymmetric cryptography during its initial negotiation and then use symmetric encryption to protect the actual communication. This is the general model used by TLS.

## TLS and HTTPS

Transport Layer Security (TLS) is a cryptographic protocol that protects communication between applications over a network. HTTPS is HTTP carried over TLS.

When a browser connects to an HTTPS website, TLS establishes a secure channel designed to protect data against eavesdropping, tampering, and message forgery.

### The TLS Handshake

Before application data is exchanged, the browser and server perform a handshake. They negotiate protocol parameters, establish shared cryptographic key material, and authenticate the server when certificate authentication is used.

1.  **Client Hello:** The browser sends the TLS versions, cryptographic options, and key-exchange information it supports.
2.  **Server Hello:** The server selects compatible parameters and provides its key-exchange information.
3.  **Key establishment:** Both sides derive matching cryptographic secrets using the negotiated key-exchange mechanism.
4.  **Authentication:** The server proves its identity using its certificate and corresponding private key.
5.  **Secure communication:** Both sides derive traffic keys and use authenticated encryption to protect application data.

The exact handshake depends on the TLS version and negotiated configuration. TLS 1.3, for example, uses modern key-exchange and authentication mechanisms rather than simply generating one shared encryption code and sending it across the network.

### Certificate Authorities

A digital certificate binds a public key to a domain name or another identity. It is issued by a certificate authority (CA), or validated through a certificate chain that leads to a trusted root certificate.

Operating systems and applications maintain trust stores containing trusted root certificates. During a TLS connection, the browser checks the certificate chain, domain name, validity period, and other relevant conditions before trusting the server's identity.

Certificate authorities do not encrypt every connection themselves. Their role is to help establish whether the public key presented by a server can be trusted as belonging to the requested domain.

## What Encryption Protects

### Confidentiality

Encryption prevents unauthorized parties who intercept protected data from reading its contents. This is particularly important when transmitting passwords, payment information, private messages, and confidential documents across networks.

### Integrity

Encryption alone does not necessarily prevent data from being modified. Modern authenticated encryption schemes combine confidentiality with integrity checks. They allow the receiving system to detect whether protected data has been altered.

### Authentication

Cryptographic authentication helps verify the identity of a communicating party or the origin of a message. In HTTPS, certificate validation helps the browser establish that it is communicating with the domain it requested rather than an impostor.

### Protection Against Network Interception

Without adequate transport encryption, an attacker positioned between communicating systems may be able to read or modify transmitted information. This is commonly associated with **man-in-the-middle attacks**.

TLS makes passive interception and undetected modification substantially harder when correctly configured and when certificate validation is properly enforced.

## Where Encryption Is Used

### Web Browsing

HTTPS protects communication between browsers and websites. It helps prevent network operators and other intermediaries from reading page contents, login credentials, and other application data in transit.

However, HTTPS does not hide every detail of a connection. An observer may still infer information from IP addresses, traffic timing, data volume, and other network metadata. DNS queries and some connection metadata may also remain visible depending on the protocols in use.

### End-to-End Encrypted Messaging

End-to-end encryption (E2EE) protects messages so that only the communicating participants hold the keys required to read their contents. The service provider should not be able to decrypt message contents while the system is operating as designed.

This differs from ordinary transport encryption. With transport encryption, communication is protected between a device and a service. The service itself may still be able to access the data. With end-to-end encryption, protection extends between the communicating endpoints.

The distinction matters when evaluating messaging services. For example, Telegram's ordinary cloud chats are not end-to-end encrypted by default; its separate Secret Chats use end-to-end encryption.

### Device and Disk Encryption

Full-disk encryption protects data stored on a device by encrypting the underlying storage. Without the appropriate authentication credentials or recovery key, someone who obtains a powered-off device should not be able to read its protected contents directly.

This is particularly useful when a laptop or phone is lost, stolen, or accessed without authorization. However, disk encryption does not necessarily protect data while the device is unlocked and in use.

### Cloud Storage and File Encryption

Cloud storage providers commonly encrypt data during transmission and while it is stored on their infrastructure. However, server-side encryption does not necessarily prevent the provider from accessing stored content.

Client-side encryption changes this arrangement. Files are encrypted on the user's device before being uploaded, so the cloud provider does not automatically receive the plaintext files or the keys needed to decrypt them.

Tools such as [Cryptomator](https://cryptomator.org/) provide this type of protection for files stored with cloud services.

## Limitations and Risks

Encryption is a fundamental security mechanism, but it is not a complete security strategy. Its protection depends on the surrounding system, endpoint security, implementation quality, and key management.

### Key Loss and Recovery

Losing an encryption key or recovery credential can make protected data permanently inaccessible. Strong encryption is designed to prevent unauthorized recovery, which also means there may be no practical way to recover data when the legitimate owner loses the required keys.

Recovery keys and important credentials should therefore be stored securely, with appropriate backups and access controls.

### Key Compromise

If an attacker obtains a private key, password, or other secret used to protect information, the security provided by that key may be lost. Hardware security, secure storage, access controls, and key rotation are important parts of a reliable cryptographic system.

### Endpoint Compromise

Encryption cannot protect information from malware or an attacker who already controls an endpoint. If a device is compromised while a conversation or encrypted file is accessible, malicious software may capture the information before it is encrypted or after it is decrypted.

### Metadata Exposure

Encryption protects content, not necessarily the surrounding metadata. Depending on the system, information such as communicating IP addresses, connection times, message sizes, account identifiers, and traffic patterns may remain observable.

### Performance and Implementation

Cryptographic operations require processing resources, but modern hardware often accelerates common encryption algorithms. For most everyday applications, the performance overhead is small compared with other sources of system workload.

Poor implementation, outdated protocols, weak passwords, insecure key storage, or incorrect configuration can undermine otherwise strong cryptographic algorithms.

## Encryption and Its Misuse

Encryption is a neutral technology. It protects legitimate communication and stored information, but the same underlying techniques can also be used by attackers.

### Ransomware

Ransomware commonly uses encryption to make a victim's files inaccessible. After gaining access to a system, attackers encrypt selected files or storage systems and demand payment in exchange for a decryption key.

Payment does not guarantee that the attacker will provide a working key or restore the affected data. Maintaining offline or otherwise isolated backups is an important defence against data loss.

### Malicious Traffic Hidden in Encrypted Connections

Attackers can use HTTPS and other encrypted channels to communicate with compromised systems or transfer malicious payloads. Network monitoring systems that cannot inspect encrypted traffic may have less visibility into its contents.

This does not mean encryption disables security software. Endpoint protection, behavioural detection, domain reputation, traffic analysis, and carefully configured network inspection can still identify many threats without treating all encrypted traffic as malicious.

## Using Encryption in Everyday Life

Encryption is already built into much of the technology people use. Rather than installing a separate encryption application for every activity, the more useful approach is to understand where protection exists and where additional safeguards are needed.

- **Websites:** Prefer HTTPS connections and do not ignore certificate warnings.
- **Messaging:** Choose services that provide end-to-end encryption and understand whether backups are protected by the same encryption model.
- **Devices:** Enable full-disk encryption and protect devices with strong authentication.
- **Passwords:** Use a reputable password manager and unique credentials for different accounts.
- **Cloud files:** Consider client-side encryption when storing sensitive information with a third-party provider.
- **Recovery:** Keep recovery keys and backups in secure, separate locations.

## Conclusion

Encryption protects information by making it inaccessible to parties without the required cryptographic keys. It is fundamental to secure web browsing, private communication, device protection, and modern data storage.

But encryption is not anonymity, and it does not eliminate every form of surveillance or cyberattack. Its effectiveness depends on how it is implemented, how keys are managed, and whether the devices using it can be trusted.

Understanding these boundaries is as important as using encryption itself.
