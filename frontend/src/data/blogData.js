export const blogPosts = {
  'what-is-webrtc': {
    slug: 'what-is-webrtc',
    title: 'What is WebRTC? A Simple Explanation of Browser-to-Browser Communication',
    description: 'Learn what WebRTC is, how it works, and why it matters for file sharing, video calls, and real-time communication — explained in plain language with technical depth.',
    category: 'Technical',
    author: 'FileDrift Team',
    date: '2025-07-10',
    readTime: '8 min read',
    keywords: 'what is webrtc, webrtc explained, web real time communication, webrtc file sharing, browser to browser connection',
    content: `
## What is WebRTC?

**WebRTC (Web Real-Time Communication) is a free, open-source technology built into every modern web browser that enables direct communication between browsers without needing a server in the middle.** It powers video calls, voice chat, screen sharing, and — most relevant to FileDrift — peer-to-peer file transfers.

When you use Google Meet, Discord in your browser, or FileDrift, you're using WebRTC. The technology was originally developed by Google and became a W3C standard in 2021.

## How does WebRTC work?

WebRTC creates a direct connection between two browsers. Here's the simplified version of what happens:

**1. Signaling (the introduction)**
Before two browsers can talk directly, they need to find each other. A signaling server acts as an introducer — it passes connection information (called SDP offers and answers) between the two browsers. Think of it like two people exchanging phone numbers through a mutual friend. The friend never joins the actual call.

**2. NAT Traversal (finding a path)**
Most devices sit behind routers and firewalls that block direct incoming connections. WebRTC uses two protocols to solve this:
- **STUN** (Session Traversal Utilities for NAT) — helps a browser discover its public IP address and port
- **TURN** (Traversal Using Relays around NAT) — if a direct connection truly isn't possible, TURN provides a relay server as a fallback

**3. Direct Connection (the conversation)**
Once both browsers know how to reach each other, they establish a direct peer-to-peer connection. From this point, data flows directly between them — the signaling server is no longer involved.

**4. Encryption (built in)**
Every WebRTC connection is encrypted by default using DTLS (Datagram Transport Layer Security). This isn't optional — encryption is mandatory in the WebRTC specification. Even if data passes through a TURN relay, the relay can't decrypt the contents.

## Why does WebRTC matter for file sharing?

Traditional file sharing works like this: you upload a file to a server, then the recipient downloads it from that server. This creates three problems:

1. **Speed**: The file has to travel twice — once up, once down. On a 10 Mbps upload connection, sending a 1GB file takes about 13 minutes just for the upload, then more time for the download.

2. **Privacy**: The server has your file. The company running the server can read it, scan it, or be compelled to hand it over. Even with "encryption at rest," the server operator holds the decryption keys.

3. **Size limits**: Servers cost money. Storage costs money. So services impose file size limits to control costs — WeTransfer caps free users at 2GB.

WebRTC eliminates all three problems. Files go directly from one browser to another. There's no server storage, so there's no size limit. The connection is encrypted end-to-end, so no third party can read the data. And transfers on the same network happen at LAN speed.

## WebRTC browser support

WebRTC is supported by every major browser:
- **Chrome** — full support since 2012
- **Firefox** — full support since 2013
- **Safari** — full support since 2017
- **Edge** — full support since 2018 (Chromium-based)
- **Opera, Brave, Vivaldi** — full support (Chromium-based)

On mobile, Chrome for Android and Safari for iOS both support WebRTC fully. This means FileDrift works on virtually any device with a browser.

## WebRTC vs WebSockets

People sometimes confuse WebRTC with WebSockets. Here's the key difference:

**WebSockets** create a persistent connection between a browser and a server. Data always routes through the server. Good for chat apps, live notifications, and any client-server communication.

**WebRTC** creates a direct connection between two browsers. Data flows peer-to-peer without touching a server. Good for video calls, file sharing, and any scenario where you want to avoid a server middleman.

FileDrift uses both: WebSockets for the initial signaling (helping two browsers find each other) and WebRTC for the actual file transfer (sending data directly between browsers).

## The future of WebRTC

WebRTC continues to evolve. Recent developments include:
- **Insertable Streams** — allows custom processing of media streams
- **WebTransport** — a potential complement/successor for some use cases
- **Improved data channel performance** — larger buffer sizes and better throughput
- **WebCodecs** — more efficient video encoding/decoding

For file sharing, the key trend is improving data channel throughput. As browsers optimize WebRTC data channels, peer-to-peer file transfers will get even faster.

## How FileDrift uses WebRTC

FileDrift uses WebRTC's data channels specifically for file transfer:

1. You select a file on the sender's browser
2. FileDrift generates a unique link containing a session ID
3. The recipient opens the link, triggering a WebRTC connection via our signaling server
4. Once connected, the file is chunked into 256KB pieces and streamed through the encrypted WebRTC data channel
5. The recipient's browser reassembles the chunks and triggers a download
6. Our server never sees, stores, or processes any file data

This architecture gives you the speed of a direct connection, the security of end-to-end encryption, and the convenience of needing nothing more than a web browser.
    `,
    relatedLinks: [
      { label: 'How FileDrift Works', path: '/how-it-works', description: 'See WebRTC in action' },
      { label: 'End-to-End Encryption', path: '/features/end-to-end-encryption', description: 'How WebRTC encryption protects your files' },
      { label: 'P2P vs Cloud File Sharing', path: '/blog/p2p-vs-cloud-file-sharing', description: 'Compare transfer architectures' },
    ],
  },

  'p2p-vs-cloud-file-sharing': {
    slug: 'p2p-vs-cloud-file-sharing',
    title: 'P2P vs Cloud File Sharing: Which is Better? A Complete Comparison',
    description: 'Peer-to-peer vs cloud file sharing — compare speed, privacy, file size limits, and reliability. Learn when P2P wins and when cloud is the better choice.',
    category: 'Guides',
    author: 'FileDrift Team',
    date: '2025-07-08',
    readTime: '10 min read',
    keywords: 'p2p vs cloud file sharing, peer to peer file sharing, cloud file sharing, p2p file transfer vs upload, direct file transfer',
    content: `
## P2P vs Cloud: Two fundamentally different approaches

When you share a file online, the data has to get from your device to someone else's. There are two fundamentally different ways to do this — and the choice between them affects speed, privacy, cost, and convenience.

**Cloud file sharing** (WeTransfer, Google Drive, Dropbox): You upload the file to a company's server. The recipient downloads it from that server. The server is the middleman.

**Peer-to-peer file sharing** (FileDrift, WebRTC-based tools): The file transfers directly from your device to the recipient's device. No server middleman.

Both approaches have real advantages. Let's compare them honestly.

## Speed: P2P wins (usually)

**Cloud**: Your file travels twice — upload to server, then download to recipient. If you have 10 Mbps upload speed, a 1GB file takes ~13 minutes just to upload. The recipient then needs to download it.

**P2P**: Your file travels once — directly to the recipient. Same 1GB file, same connection, half the time. On a local network (same WiFi), P2P transfers can hit 100+ Mbps because data never leaves the network.

**The exception**: If the sender has a much faster connection to the cloud server than to the recipient, cloud can occasionally be faster. But this is rare — P2P is faster in the vast majority of real-world scenarios.

## Privacy: P2P wins (decisively)

**Cloud**: The file sits on someone else's server. The company can technically access it. They can be subpoenaed for it. They may scan it for malware, copyright, or other content. Even with "encryption at rest," the company holds the keys.

**P2P**: The file goes directly from one device to another. No third party ever has access to the file contents. With WebRTC, the connection is encrypted end-to-end — even the signaling server can't decrypt the data.

This isn't theoretical. Cloud providers have Terms of Service that typically grant them the right to scan your content. P2P eliminates this concern entirely.

## File size limits: P2P wins

**Cloud**: Servers cost money. Storage costs money. So cloud services impose limits:
- WeTransfer: 2GB (free), 200GB (paid)
- Google Drive: 15GB storage (free)
- Dropbox: 2GB storage (free)

**P2P**: Since files don't touch a server, there's no storage cost and no reason for a size limit. FileDrift has no file size limit whatsoever. Send 1MB or 100GB — same experience.

## Reliability and availability: Cloud wins

This is where cloud has a genuine advantage.

**Cloud**: Upload once, download anytime. The recipient doesn't need to be online when you send. Links last for days or weeks. The file persists until it's deleted.

**P2P**: Both sender and recipient must be online simultaneously. If the connection drops, the transfer may need to restart. There's no "send now, download later" option.

For asynchronous sharing — "I'll send this now, you download it whenever" — cloud is objectively better. P2P requires real-time coordination.

## Cost: P2P wins

**Cloud**: Free tiers are limited. Want more storage or larger files? Pay monthly:
- WeTransfer Pro: €12/month
- Google One: $1.99-9.99/month
- Dropbox Plus: $11.99/month

**P2P**: FileDrift is free. No tiers, no paywalls, no premium features. Since there's no server storage, there's no cost to pass on to users.

## When to use P2P (FileDrift)

P2P file sharing is the better choice when:
- **The file is large** — no size limits, faster transfer
- **Privacy matters** — no third-party server access
- **Both people are online** — ready to transfer right now
- **You're on the same network** — LAN-speed transfers
- **You don't want accounts** — zero friction, zero data collection
- **It's a one-time share** — no need for persistent storage

## When to use cloud

Cloud file sharing is the better choice when:
- **The recipient isn't online right now** — async sharing
- **Multiple people need the file** — share a link with many recipients
- **You need persistent storage** — access files across devices over time
- **You need collaboration** — commenting, editing, version history
- **The connection is unreliable** — cloud handles interruptions better

## The honest answer: use both

Most people benefit from having both tools. Use Google Drive for documents you collaborate on and access across devices. Use FileDrift when you need to send a large file to someone right now — fast, private, and without burning through cloud storage.

The important thing is to choose consciously. Don't default to cloud upload when you're transferring a 5GB video to someone sitting across the room on the same WiFi. And don't try to use P2P when you need to send a file to someone in a different timezone who'll download it tomorrow.
    `,
    relatedLinks: [
      { label: 'How P2P Transfer Works', path: '/how-it-works', description: 'FileDrift\'s P2P architecture explained' },
      { label: 'FileDrift vs WeTransfer', path: '/vs/wetransfer', description: 'P2P vs cloud in practice' },
      { label: 'No File Size Limit', path: '/features/no-file-size-limit', description: 'Why P2P means unlimited file sizes' },
    ],
  },

  'is-file-sharing-safe': {
    slug: 'is-file-sharing-safe',
    title: 'Is File Sharing Safe? What You Need to Know in 2025',
    description: 'Is online file sharing safe? Learn about encryption, privacy risks, and how to share files securely. Compare the security of cloud vs P2P file sharing.',
    category: 'Guides',
    author: 'FileDrift Team',
    date: '2025-07-05',
    readTime: '9 min read',
    keywords: 'is file sharing safe, secure file sharing, file sharing security, safe way to share files online, encrypted file transfer',
    content: `
## Is file sharing safe? It depends on how you do it.

The short answer: **file sharing is safe if you understand how your chosen tool handles your data.** The long answer requires understanding encryption, server storage, and who can access your files during and after transfer.

Let's break down the real security considerations.

## The three moments your file is vulnerable

When you share a file online, there are three points where it could be compromised:

### 1. In transit (while transferring)
As your file travels from your device to its destination, it passes through networks, routers, and potentially multiple servers. Without encryption, anyone monitoring these networks could intercept the data.

**How to stay safe**: Use services that encrypt files in transit. Look for HTTPS (for uploads) or end-to-end encryption (for P2P). Avoid sharing files over unencrypted HTTP or public WiFi without a VPN.

### 2. At rest (while stored on a server)
If you use a cloud service, your file sits on their server after upload. The security of your file now depends entirely on that company's security practices.

**How to stay safe**: Choose services that encrypt files at rest. Better yet, choose services that use end-to-end encryption so they can't access your files even on their own servers. Or use P2P tools like FileDrift that never store files on a server at all.

### 3. On the receiving device (after download)
Once the file is on the recipient's device, its security depends on their device security — their OS, antivirus, disk encryption, and who has physical access.

**How to stay safe**: This is largely outside your control as the sender. You can help by only sharing files with people you trust and using services that don't create persistent download links that could be discovered by others.

## Cloud file sharing security: what you should know

When you upload a file to WeTransfer, Google Drive, or Dropbox, here's what typically happens:

1. **Your file is encrypted in transit** (HTTPS) between your browser and their server ✓
2. **Your file is stored on their server**, usually encrypted at rest ✓
3. **The company has the decryption keys** — they can decrypt and read your file ✗
4. **The company may scan your file** for malware, copyright, or Terms of Service violations ✗
5. **Law enforcement can subpoena your files** from the company with a court order ✗

This doesn't mean cloud sharing is "unsafe" — it means you're trusting the company with your data. For most files, this is perfectly fine. For sensitive files — legal documents, medical records, proprietary business data — it's worth considering alternatives.

## P2P file sharing security: the privacy advantage

Peer-to-peer file sharing with tools like FileDrift works differently:

1. **Your file is encrypted end-to-end** using DTLS (mandatory for WebRTC) ✓
2. **Your file never touches a server** — it goes directly between browsers ✓
3. **No company has access to your file contents** — not even FileDrift ✓
4. **No persistent storage** — the file exists only on the sender's and recipient's devices ✓
5. **No data to subpoena** — there's nothing stored to hand over ✓

The tradeoff is that both people need to be online simultaneously. But for security-conscious file sharing, P2P is objectively stronger.

## Red flags to watch for

When evaluating any file sharing service, watch for these security red flags:

- **No encryption information** — If the service doesn't clearly state its encryption method, assume the worst
- **Files accessible via simple URLs** — If changing a few characters in a download URL could reveal someone else's file, that's a critical vulnerability
- **No HTTPS** — If the website doesn't use HTTPS, files uploaded through it are not encrypted in transit
- **Vague privacy policies** — "We may share your data with partners" is a red flag
- **Required personal information** — The less data they collect, the less data can be breached

## How to share files safely: best practices

1. **Use end-to-end encryption** when possible — P2P tools like FileDrift, or cloud services with E2E encryption
2. **Don't share sensitive files over email** — email attachments are often not encrypted end-to-end
3. **Use strong, unique passwords** for cloud storage accounts
4. **Enable 2FA** on any cloud storage service you use
5. **Check sharing permissions** before sharing cloud files — "anyone with the link" vs "specific people only"
6. **Use P2P for sensitive one-time transfers** — when the file doesn't need to persist in the cloud
7. **Be cautious on public WiFi** — use a VPN or P2P tool with encryption

## The bottom line

File sharing is safe when you understand and control how your data is handled. For everyday files, cloud services with good security practices are perfectly fine. For sensitive, large, or privacy-critical files, peer-to-peer tools like FileDrift offer stronger security guarantees because your files never leave your control.

The safest file sharing method is the one where the fewest third parties have access to your data. With P2P, that number is zero.
    `,
    relatedLinks: [
      { label: 'Security & Privacy', path: '/security', description: 'FileDrift\'s security documentation' },
      { label: 'End-to-End Encryption', path: '/features/end-to-end-encryption', description: 'How FileDrift encrypts your files' },
      { label: 'What is WebRTC?', path: '/blog/what-is-webrtc', description: 'The technology behind secure P2P transfers' },
    ],
  },
};

export const blogPostsList = Object.values(blogPosts).map(post => ({
  slug: post.slug,
  title: post.title,
  description: post.description,
  category: post.category,
  date: post.date,
  readTime: post.readTime,
}));
