export const competitors = {
  wetransfer: {
    slug: 'wetransfer',
    name: 'WeTransfer',
    title: 'FileDrift vs WeTransfer — Which is faster for large files?',
    description: 'Compare FileDrift and WeTransfer side by side. See why browser-to-browser P2P file transfer is faster, more private, and has no file size limits compared to WeTransfer\'s cloud upload model.',
    heroSubtitle: 'WeTransfer uploads your files to a cloud server, then the recipient downloads them. FileDrift skips the middleman — files go directly from your browser to theirs. Here\'s what that means in practice.',
    headers: ['Feature', 'FileDrift', 'WeTransfer'],
    rows: [
      ['File Size Limit', 'Unlimited', '2 GB (free)'],
      ['Upload Required', 'No — direct P2P', 'Yes — cloud upload'],
      ['Transfer Speed', 'LAN speed possible', 'Limited by server'],
      ['Account Required', 'No', 'No (but limited)'],
      ['Privacy Model', 'End-to-end encrypted', 'Server-side storage'],
      ['Files Stored on Server', 'Never', 'Yes (7 days)'],
      ['Works Offline (LAN)', '✓', '✗'],
      ['Price', 'Free', 'Free (limited) / €12/mo'],
      ['Open Source', '✓', '✗'],
    ],
    prosFileDrift: [
      'No file size limit — send 50GB video files without breaking a sweat',
      'Files never touch a third-party server, so nobody can intercept them',
      'Transfers on the same network happen at LAN speed — often 10-100x faster',
      'No account, no email, no tracking — just share a link',
      'Completely free with no paywalls on features',
    ],
    prosCompetitor: [
      'Works asynchronously — the recipient doesn\'t need to be online at the same time',
      'File links last 7 days, so recipients can download later',
      'More widely known brand — recipients may feel more comfortable',
      'Has a polished upload progress UI and email notification system',
    ],
    verdict: 'If both people are online at the same time, FileDrift is objectively faster and more private. WeTransfer wins when you need to send a file and the other person isn\'t available right now. For large files, same-network transfers, or anything privacy-sensitive, FileDrift is the better choice.',
    faqs: [
      {
        question: 'Is FileDrift faster than WeTransfer?',
        answer: 'Yes, significantly. WeTransfer requires uploading your file to their servers and then downloading it on the other end — doubling the transfer time. FileDrift sends files directly between browsers, cutting transfer time in half or more. On the same local network, FileDrift transfers can be 10-100x faster.'
      },
      {
        question: 'Does WeTransfer have a file size limit?',
        answer: 'Yes. WeTransfer\'s free plan limits files to 2GB. Their paid plan (WeTransfer Pro at €12/month) increases this to 200GB. FileDrift has no file size limit at all — it\'s completely free regardless of file size.'
      },
      {
        question: 'Is FileDrift more private than WeTransfer?',
        answer: 'Yes. WeTransfer stores your files on their servers for up to 7 days, meaning WeTransfer (and potentially others) can access your files. FileDrift never stores files — they go directly from one browser to another using encrypted WebRTC connections. Even FileDrift\'s servers never see your file contents.'
      },
      {
        question: 'Can I use FileDrift if the other person is offline?',
        answer: 'No — FileDrift requires both the sender and receiver to be online simultaneously, since files transfer directly between browsers. If you need to send a file to someone who isn\'t online right now, WeTransfer\'s asynchronous model is a better fit for that specific use case.'
      },
    ],
  },

  'google-drive': {
    slug: 'google-drive',
    name: 'Google Drive',
    title: 'FileDrift vs Google Drive — Privacy-first file sharing without cloud storage',
    description: 'Compare FileDrift and Google Drive for file sharing. FileDrift offers direct browser-to-browser transfers with no cloud storage, no Google account, and no file size limits.',
    heroSubtitle: 'Google Drive stores your files in Google\'s cloud and shares them via links. FileDrift transfers files directly between browsers — nothing is stored anywhere. Different tools for different jobs.',
    headers: ['Feature', 'FileDrift', 'Google Drive'],
    rows: [
      ['File Size Limit', 'Unlimited', '15 GB storage (free)'],
      ['Upload Required', 'No — direct P2P', 'Yes — cloud upload'],
      ['Transfer Speed', 'LAN speed possible', 'Upload + Download speed'],
      ['Account Required', 'No', 'Yes (Google account)'],
      ['Privacy Model', 'End-to-end encrypted', 'Google can access files'],
      ['Files Stored on Server', 'Never', 'Yes (permanent)'],
      ['Storage Space Needed', 'None', 'Counts against quota'],
      ['Price', 'Free', 'Free (15GB) / $1.99+/mo'],
      ['Works Without Internet', 'LAN only', '✗'],
    ],
    prosFileDrift: [
      'No Google account needed — share with anyone instantly',
      'Files never stored on any server — maximum privacy',
      'No storage quota — send a 100GB file without worrying about space',
      'Faster transfers since files don\'t upload to a cloud server first',
      'No tracking, no data collection, no ads',
    ],
    prosCompetitor: [
      'Files persist in the cloud — access them anytime, any device',
      'Collaboration features — real-time editing, comments, version history',
      'Fine-grained sharing permissions and access control',
      'Deep integration with Google Workspace (Docs, Sheets, etc.)',
      'Offline access to synced files',
    ],
    verdict: 'Google Drive is a cloud storage and collaboration platform. FileDrift is a file transfer tool. If you need to store files, collaborate on documents, or access files across devices over time, Google Drive is the right tool. If you need to send a file to someone right now — especially a large file — without creating accounts, using storage quota, or letting Google scan your files, FileDrift is faster and more private.',
    faqs: [
      {
        question: 'Do I need a Google account to use FileDrift?',
        answer: 'No. FileDrift requires no account whatsoever. Just open the website, select a file, share the link, and the transfer starts. Google Drive requires both the sender and recipient to have Google accounts for full functionality.'
      },
      {
        question: 'Does FileDrift use my Google Drive storage?',
        answer: 'No. FileDrift doesn\'t use any cloud storage at all. Files transfer directly from one browser to another. Your Google Drive storage quota is completely unaffected.'
      },
      {
        question: 'Can Google see files I share through FileDrift?',
        answer: 'No. FileDrift transfers files directly between browsers using WebRTC with DTLS encryption. Google, FileDrift, and any other third party never have access to your file contents. With Google Drive, Google can technically access and scan files stored on their servers.'
      },
      {
        question: 'Is FileDrift a replacement for Google Drive?',
        answer: 'Not exactly. Google Drive is a cloud storage platform for keeping files long-term and collaborating. FileDrift is specifically for transferring files between people or devices right now. They solve different problems — many people use both.'
      },
    ],
  },

  'send-anywhere': {
    slug: 'send-anywhere',
    name: 'Send Anywhere',
    title: 'FileDrift vs Send Anywhere — No app install needed',
    description: 'Compare FileDrift and Send Anywhere for peer-to-peer file sharing. FileDrift works entirely in the browser with no app installation, while Send Anywhere requires downloading their app for best results.',
    heroSubtitle: 'Send Anywhere is a P2P file sharing app that works across platforms. FileDrift does the same thing but entirely in the browser — no app download needed. Both use direct transfers, but the approach is different.',
    headers: ['Feature', 'FileDrift', 'Send Anywhere'],
    rows: [
      ['File Size Limit', 'Unlimited', 'Unlimited (app)'],
      ['App Install Required', 'No — browser only', 'Yes (for best experience)'],
      ['Works in Browser', '✓ (full features)', 'Limited (10GB max)'],
      ['Account Required', 'No', 'No'],
      ['Transfer Method', 'WebRTC P2P', 'P2P + relay servers'],
      ['Privacy', 'End-to-end encrypted', 'Encrypted in transit'],
      ['Ads', 'None', 'Yes (free version)'],
      ['Price', 'Free', 'Free (with ads) / $5.99/mo'],
      ['Open Source', '✓', '✗'],
    ],
    prosFileDrift: [
      'No app to download or install — works entirely in the browser',
      'No ads, ever — completely free without interruptions',
      'Open source — you can verify the code yourself',
      'Simpler UX — just share a link, no 6-digit codes to type',
      'WebRTC ensures true end-to-end encryption',
    ],
    prosCompetitor: [
      'Native apps for iOS, Android, Windows, Mac — deeper OS integration',
      'Can transfer to multiple recipients simultaneously',
      '6-digit key system works well for in-person sharing',
      'Has a file link feature for asynchronous sharing (files stored 48h)',
      'Supports cross-platform clipboard sharing',
    ],
    verdict: 'Both tools use direct peer-to-peer transfers, but FileDrift wins on simplicity — no app to install, no ads, no account, just a link. Send Anywhere is better if you frequently transfer between specific devices and want native app performance. For quick, one-time file shares between people, FileDrift is the frictionless choice.',
    faqs: [
      {
        question: 'Do I need to install an app to use FileDrift?',
        answer: 'No. FileDrift works entirely in your web browser — Chrome, Firefox, Safari, Edge, or any modern browser. There\'s nothing to download or install. Send Anywhere recommends installing their app for the best experience and limits browser transfers to 10GB.'
      },
      {
        question: 'Is FileDrift truly peer-to-peer like Send Anywhere?',
        answer: 'Yes. FileDrift uses WebRTC to establish direct peer-to-peer connections between browsers. Your files transfer directly from one device to another without passing through any server. Send Anywhere also uses P2P but may route through relay servers in some cases.'
      },
      {
        question: 'Does FileDrift have ads?',
        answer: 'No. FileDrift is completely ad-free and always will be. Send Anywhere\'s free version shows ads during transfers. Their paid plan ($5.99/month) removes ads.'
      },
      {
        question: 'Can I share files with multiple people at once?',
        answer: 'Currently, FileDrift supports one-to-one transfers. If you need to send the same file to multiple people, you\'d need to create separate transfer links. Send Anywhere supports multi-recipient transfers through their app.'
      },
    ],
  },
};
