export const useCases = {
  'send-large-video-files': {
    slug: 'send-large-video-files',
    title: 'Send Large Video Files Without Uploading | FileDrift',
    h1: 'Send large video files instantly — no upload, no compression',
    description: 'Send video files of any size directly from your browser. No upload, no file size limit, no compression. FileDrift uses WebRTC to transfer large video files peer-to-peer.',
    keywords: 'send large video files, share large video files free, transfer large video files online, send video files without compression',
    firstParagraph: 'FileDrift lets you send video files of any size — 4K footage, raw ProRes files, hour-long recordings — directly from your browser to the recipient\'s browser. There\'s no upload step, no compression, and no file size limit. The video arrives exactly as you recorded it.',
    problem: 'Video files are huge. A 10-minute 4K video can easily be 5-10GB. Most file sharing services cap at 2-5GB, force compression, or take forever to upload and download. Cloud upload adds latency: you upload the full file to a server, then the recipient downloads it — doubling the transfer time.',
    solution: 'FileDrift uses WebRTC to transfer your video file directly from your browser to the recipient\'s browser. There\'s no server in the middle, so the file doesn\'t need to upload and download. The transfer speed is limited only by your internet connection — and on the same local network, transfers happen at near-instant LAN speeds.',
    steps: [
      { title: 'Select your video file', description: 'Drag and drop or click to browse. Any format, any size — MP4, MOV, ProRes, MKV, AVI, whatever.' },
      { title: 'Share the link', description: 'Copy the unique transfer link and send it to the recipient via text, email, or any messaging app.' },
      { title: 'Transfer starts automatically', description: 'When the recipient opens the link, the video transfers directly between browsers. No waiting for an upload to finish first.' },
    ],
    stats: [
      { label: 'Max file size', value: 'Unlimited' },
      { label: 'Compression', value: 'None' },
      { label: 'Upload to server', value: 'Never' },
    ],
    relatedLinks: [
      { label: 'How P2P Transfer Works', path: '/how-it-works', description: 'Understand the technology behind direct browser transfers' },
      { label: 'FileDrift vs WeTransfer', path: '/vs/wetransfer', description: 'Compare speed and limits for large file transfers' },
      { label: 'End-to-End Encryption', path: '/features/end-to-end-encryption', description: 'How your video files stay private during transfer' },
      { label: 'Security & Privacy', path: '/security', description: 'Our no-storage, no-server policy explained' },
    ],
  },

  'share-files-on-local-network': {
    slug: 'share-files-on-local-network',
    title: 'Share Files on Local Network Instantly | FileDrift',
    h1: 'Share files on your local network — blazing fast, no internet needed',
    description: 'Transfer files between devices on the same WiFi or local network at maximum speed. FileDrift uses WebRTC for direct device-to-device transfer without any cloud upload.',
    keywords: 'share files local network, transfer files same wifi, local file sharing, LAN file transfer browser',
    firstParagraph: 'When two devices are on the same WiFi network, FileDrift transfers files between them at LAN speed — often 100+ Mbps. No internet upload, no cloud servers, just a direct connection between your devices. A 1GB file can transfer in under 10 seconds.',
    problem: 'Sharing files between your phone and laptop, or between two computers on the same network, shouldn\'t require uploading to a cloud server thousands of miles away. But most file sharing tools — Google Drive, WeTransfer, Dropbox — route everything through their cloud, adding unnecessary latency and bandwidth usage.',
    solution: 'FileDrift\'s WebRTC connection detects when both devices are on the same network and creates a direct local path. The file travels directly from one device\'s browser to the other\'s — never leaving your local network. This means transfers happen at your network\'s maximum speed, not your internet upload speed.',
    steps: [
      { title: 'Open FileDrift on both devices', description: 'Open filedrift.app in a browser on your phone, tablet, laptop, or desktop — any device with a modern browser.' },
      { title: 'Select your file on the sender', description: 'Choose the file you want to share. The sender gets a link and QR code.' },
      { title: 'Scan the QR or open the link', description: 'On the receiving device, scan the QR code or open the link. The file transfers at LAN speed.' },
    ],
    stats: [
      { label: 'LAN transfer speed', value: '100+ Mbps' },
      { label: 'Internet needed', value: 'Only for signaling' },
      { label: 'Setup required', value: 'None' },
    ],
    relatedLinks: [
      { label: 'How P2P Transfer Works', path: '/how-it-works', description: 'How WebRTC creates direct device connections' },
      { label: 'Transfer Between Devices', path: '/use-cases/transfer-files-between-devices', description: 'Cross-device file transfer guide' },
      { label: 'No File Size Limit', path: '/features/no-file-size-limit', description: 'Send any size file on your local network' },
      { label: 'Security & Privacy', path: '/security', description: 'How files stay on your network' },
    ],
  },

  'transfer-files-between-devices': {
    slug: 'transfer-files-between-devices',
    title: 'Transfer Files Between Devices — Phone, Laptop, Tablet | FileDrift',
    h1: 'Transfer files between any devices — no cables, no apps, no accounts',
    description: 'Transfer files between your phone, laptop, tablet, or desktop using just a web browser. No app install, no USB cable, no account needed. Works on any device with a browser.',
    keywords: 'transfer files between devices, send files phone to laptop, share files between phone and computer, cross device file transfer',
    firstParagraph: 'FileDrift works on any device with a modern web browser — iPhone, Android, Windows, Mac, Linux, iPad, Chromebook. Open filedrift.app on both devices, share the link or scan the QR code, and your file transfers directly between them. No app to install, no cable to find, no account to create.',
    problem: 'Getting files between your own devices is surprisingly annoying. AirDrop only works Apple-to-Apple. Nearby Share is Android-only. USB cables require the right connector. Cloud services need accounts and eat storage. Email has attachment limits. Every solution has friction.',
    solution: 'FileDrift works on every platform through the web browser — the one app every device already has. Just open the website, share a link, and files transfer directly between devices. WebRTC handles the connection automatically, whether both devices are on the same network or across the internet.',
    steps: [
      { title: 'Open FileDrift on the sending device', description: 'Navigate to filedrift.app and select the file you want to transfer.' },
      { title: 'Connect the receiving device', description: 'Scan the QR code with your phone camera, or copy the link and open it on the other device.' },
      { title: 'File arrives instantly', description: 'The file transfers directly between browsers. If both devices are on the same WiFi, it happens at LAN speed.' },
    ],
    stats: [
      { label: 'Platforms supported', value: 'All' },
      { label: 'App install needed', value: 'None' },
      { label: 'Account required', value: 'None' },
    ],
    relatedLinks: [
      { label: 'How P2P Transfer Works', path: '/how-it-works', description: 'The technology behind cross-device transfers' },
      { label: 'Share on Local Network', path: '/use-cases/share-files-on-local-network', description: 'Maximum speed same-network transfers' },
      { label: 'FileDrift vs Send Anywhere', path: '/vs/send-anywhere', description: 'Compare browser-only vs app-based solutions' },
      { label: 'Security & Privacy', path: '/security', description: 'How your files stay secure in transit' },
    ],
  },

  'send-files-without-account': {
    slug: 'send-files-without-account',
    title: 'Send Files Without Creating an Account | FileDrift',
    h1: 'Send files without an account — no signup, no email, no login',
    description: 'Share files instantly without creating an account, signing up, or providing your email. FileDrift requires zero personal information to send or receive files.',
    keywords: 'send files no account, file sharing no signup, share files without registration, anonymous file sharing',
    firstParagraph: 'FileDrift doesn\'t have accounts. There\'s no signup form, no email field, no login page. Open the website, select a file, share the link — that\'s it. We don\'t collect your name, email, or any personal information. The recipient doesn\'t need an account either.',
    problem: 'Almost every file sharing service requires an account. Google Drive needs a Google account. Dropbox needs a Dropbox account. Even "free" services like WeTransfer collect your email address. Creating accounts takes time, adds friction, and means another company has your personal information.',
    solution: 'FileDrift is designed around zero friction and zero data collection. Since files transfer directly between browsers using WebRTC, we don\'t need to store anything — not your files, not your identity. You open the site, pick a file, and share a link. The entire process takes about 5 seconds before the transfer starts.',
    steps: [
      { title: 'Just open the website', description: 'No signup, no login, no cookie consent walls. Go to filedrift.app and you\'re ready.' },
      { title: 'Pick your file', description: 'Drag and drop or browse to select any file — any type, any size.' },
      { title: 'Share the link', description: 'Send the generated link to whoever needs the file. They open it in their browser and the transfer begins. No account needed on their end either.' },
    ],
    stats: [
      { label: 'Account required', value: 'Never' },
      { label: 'Email collected', value: 'Never' },
      { label: 'Personal data stored', value: 'None' },
    ],
    relatedLinks: [
      { label: 'No Signup Required', path: '/features/no-signup-required', description: 'Why we designed FileDrift without accounts' },
      { label: 'Security & Privacy', path: '/security', description: 'Our zero-data-collection privacy policy' },
      { label: 'How P2P Transfer Works', path: '/how-it-works', description: 'Why accounts aren\'t needed for P2P transfer' },
      { label: 'FileDrift vs Google Drive', path: '/vs/google-drive', description: 'No-account sharing vs Google\'s ecosystem' },
    ],
  },
};
