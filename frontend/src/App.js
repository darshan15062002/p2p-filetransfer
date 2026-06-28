import React, { useEffect, useRef, useState } from 'react';
import background from "../src/assets/bg.jpg"
import { QRCodeCanvas } from 'qrcode.react';
import { motion } from "framer-motion";
const App = () => {
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState(null);
  const [peerId, setPeerId] = useState('');
  console.log(peerId, "-----------------------------------");
  const [isReceiver, setIsReceiver] = useState(false);
  const [receivedChunks, setReceivedChunks] = useState([]);
  const [receivedMetadata, setReceivedMetadata] = useState(null)
  const [myId, setMyId] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [socket, setSocket] = useState(null);
  const peerConnection = useRef(null);
  const dataChannelRef = useRef(null);

  const [isDragActive, setIsDragActive] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      handleFileSelect({ target: { files: [droppedFile] } });
    }
  };


  const handleFileSelect = (e) => {
    e.preventDefault?.(); // This line won't break if `e` is a mock
    const file = e.target?.files?.[0];
    if (file) {
      setFile(file);
    }
  };

  const connectToPeer = async (peerId) => {
    try {
      if (!socket) return
      const offer = await peerConnection.current.createOffer()
      await peerConnection.current.setLocalDescription(offer)
      socket?.send(JSON.stringify({ type: 'signal', to: peerId, signal: offer }))
      console.log("send offer to peer", offer);

    } catch (error) {
      console.log("Error sendding offer to peer", error);

    }
  }

  const sendFile = async () => {
    if (!file || !dataChannelRef.current) return;

    // const CHUNK_SIZE = 16384; // 16KB chunks
    // const CHUNK_SIZE = 65536; // 64KB chunks for better performance
    const CHUNK_SIZE = 262144;
    const fileReader = new FileReader();
    let offset = 0;

    // First send the file metadata
    const fileMetadata = {
      type: 'metadata',
      name: file.name,
      size: file.size,
      fileType: file.type
    };
    if (dataChannelRef.current.bufferedAmount > 1048576) {
      setTimeout(readNextChunk, 10);
      return;
    }
    dataChannelRef.current.bufferedAmountLowThreshold = 65536;

    dataChannelRef?.current?.send(JSON.stringify(fileMetadata));

    fileReader.onload = (e) => {
      try {
        const chunk = e.target.result;
        dataChannelRef.current?.send(chunk);
        offset += chunk.byteLength;

        // Calculate and update progress
        const progress = (offset / file.size) * 100;
        setProgress(progress);

        // Check if we have more chunks to send
        if (offset < file.size) {
          readNextChunk();
        } else {
          // Send transfer complete message
          dataChannelRef?.current?.send(JSON.stringify({ type: 'complete' }));
          setProgress(0);
          setFile(null);
        }

      } catch (error) {
        console.log(error);

      }
    };
    const MAX_BUFFER = 1024 * 1024; // 1MB
    const readNextChunk = async () => {
      while (
        offset < file.size &&
        dataChannelRef.current.bufferedAmount < MAX_BUFFER
      ) {
        console.log(offset, "====================");

        const slice = file.slice(offset, offset + CHUNK_SIZE);
        const buffer = await slice.arrayBuffer();

        dataChannelRef.current.send(buffer);

        offset += buffer.byteLength;

        setProgress((offset / file.size) * 100);
      }

      if (offset >= file.size) {
        dataChannelRef.current.send(
          JSON.stringify({ type: "complete" })
        );
        return;
      }

      setTimeout(readNextChunk, 10);
    };


    // Start the transfer
    readNextChunk();
  };


  useEffect(() => {
    if (!peerConnection.current && !peerId && !socket) return console.log("No peer connection or peer id");

    peerConnection.current.onicecandidate = async (event) => {
      console.log("onicecandidate", { type: 'signal', to: peerId, signal: { type: "candidate", candidate: event.candidate } });

      socket?.send(JSON.stringify({ type: 'signal', to: peerId, signal: { type: "candidate", candidate: event.candidate } }))
    }
    peerConnection.current.onconnectionstatechange = (event) => {
      console.log("Connection state:", peerConnection.current.connectionState);
    };


    peerConnection.current.ondatachannel = (event) => {
      const rdc = event.channel;

      // Create a separate array for tracking chunks that persists between renders
      let fileChunks = [];
      let fileMetadata = null;

      rdc.onmessage = (e) => {
        console.log("Received message:", e.data);
        try {
          if (typeof e.data === 'string') {
            const data = JSON.parse(e.data);
            console.log("Received string data:", data);

            if (data.type === 'metadata') {
              console.log("Received metadata:", data);
              fileMetadata = data;
              fileChunks = []; // Reset chunks for new file
              setReceivedMetadata(data);
              setReceivedChunks([]);
            }

            if (data.type === 'complete') {
              console.log("Transfer complete, creating file...");
              console.log(`Assembled ${fileChunks.length} chunks with total size: ${fileChunks.reduce((sum, chunk) => sum + chunk.byteLength, 0)} bytes`);

              // Combine all chunks and create file
              const blob = new Blob(fileChunks, {
                type: fileMetadata?.fileType || 'application/octet-stream'
              });

              console.log(`Created blob with size: ${blob.size} bytes`);

              // Create and trigger download
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = fileMetadata?.name || 'downloaded_file';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);

              // Cleanup
              URL.revokeObjectURL(url);
              fileChunks = [];
              fileMetadata = null;
              setReceivedChunks([]);
              // setReceivedMetadata(null);
              // setProgress(0);
            }
          } else {
            // Handle binary chunk
            console.log("Received chunk size:", e.data.byteLength);

            // Store chunk in both local variable and state
            fileChunks.push(e.data);
            setReceivedChunks(chunks => [...chunks, e.data]);

            // Update progress if we have metadata
            if (fileMetadata) {
              const totalReceived = fileChunks.reduce(
                (acc, chunk) => acc + chunk.byteLength,
                0
              );

              const progress = (totalReceived / fileMetadata.size) * 100;
              console.log(`Progress: ${progress.toFixed(1)}% (${totalReceived}/${fileMetadata.size} bytes)`);
              setProgress(progress);
            }
          }
        } catch (error) {
          console.error('Error in onmessage:', error);
        }
      };
    };
  }, [peerConnection.current, peerId, dataChannelRef.current])

  useEffect(() => {

    const urlParams = new URLSearchParams(window.location.search);
    const peerIdFromUrl = urlParams.get('peerId');
    setIsReceiver(!!peerIdFromUrl);
    setPeerId(peerIdFromUrl);

    setTimeout(() => {
      if (peerIdFromUrl && peerConnection.current && dataChannelRef.current && socket && myId) {
        connectToPeer(peerIdFromUrl);
      }
    }, 4000)

  }, [peerConnection.current, dataChannelRef.current, socket, myId]);


  useEffect(() => {
    let pc = new RTCPeerConnection({
      iceServers: [
        {
          urls: 'stun:stun.l.google.com:19302',
        },
        {
          urls: 'stun:stun1.l.google.com:19302',
        },
        {
          urls: 'stun:stun2.l.google.com:19302',
        },
        {
          urls: "turn:relay.metered.ca:80",
          username: "free",
          credential: "free"
        },
        {
          urls: "turn:openrelay.metered.ca:80",
          username: "open",
          credential: "open"
        },
        { urls: 'turn:relay1.expressturn.com:3480', username: '000000002069862758', credential: 'GBEdGy0Ha0BrIih3gt1GcwZiegk=' }
      ],
    })
    let dc = pc.createDataChannel('fileTransfer');
    peerConnection.current = pc


    dataChannelRef.current = dc


    dc.onopen = () => {
      setConnectionStatus('connected');
    };

    dc.onclose = () => {
      setConnectionStatus('disconnected');
    };




    // const _socket = new WebSocket('ws://localhost:3001')
    const _socket = new WebSocket('https://p2p-filetransfer.onrender.com')


    setSocket(_socket)

    _socket.onmessage = async (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'connect') {
          setMyId(data.clientId);
        }

        else if (data.type === 'signal') {
          if (data.signal.type === 'offer') {
            setPeerId(data.from)
            await peerConnection?.current?.setRemoteDescription(data.signal)
            const answer = await peerConnection.current.createAnswer()
            await peerConnection.current.setLocalDescription(answer)
            _socket?.send(JSON.stringify({ type: 'signal', to: data.from, signal: answer }))
            console.log("send answer to peer", answer);

          }
          else if (data.signal.type === 'answer') {
            await peerConnection?.current?.setRemoteDescription(data.signal)
            console.log("set answer from peer", data.signal);

          }
          else if (data.signal.type === "candidate") {
            if (!data.signal.candidate) return;
            await peerConnection.current.addIceCandidate(data.signal.candidate)
            console.log("add ice candidate", data.signal.candidate);
          }
        }



      } catch (error) {
        console.log(error);

      }

    }

  }, [])

  useEffect(() => {
    connectionStatus === 'connected' && sendFile()
  }, [connectionStatus])

  const link = `${window.location.origin}/?peerId=${myId}`;

  const truncateFileName = (name, maxLength = 25) => {
    const dotIndex = name.lastIndexOf(".");

    if (dotIndex === -1 || name.length <= maxLength) {
      return name;
    }

    const ext = name.slice(dotIndex);
    const base = name.slice(0, dotIndex);

    return `${base.slice(0, maxLength - ext.length - 3)}...${ext}`;
  };

  return (
    <div className="min-h-screen text-white flex items-center px-2 lg:pl-28 bg-cover bg-center" style={{
      backgroundImage: "url('./bg2.webp')",
    }}>

      <motion.div
        className="
    w-full max-w-md
    rounded-3xl
    p-8
    shadow-[0_20px_60px_rgba(65,36,2,0.25)]
  "
        style={{ background: '#FDF6E3', border: '1.5px solid #D4A843' }}
      >

        {/* Color stripe accent */}
        {/* <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
          style={{ background: 'linear-gradient(90deg, #D85A30, #1D9E75, #378ADD, #D4537E, #BA7517)' }}
        /> */}

        {!file && !isReceiver && (
          <>
            <div className="mb-4">
              <h1 className="text-2xl font-bold" style={{ color: '#412402' }}>
                Send Files
              </h1>
              <p className="mt-2 text-lg" style={{ color: '#854F0B' }}>
                Share files directly between devices.
              </p>
            </div>

            <label
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
          relative overflow-hidden
          flex flex-col items-center justify-center
          rounded-3xl h-72 cursor-pointer
          transition-all duration-300
          border-2 border-dashed
        `}
              style={{
                borderColor: isDragActive ? '#1D9E75' : '#D4A843',
                background: isDragActive ? 'rgba(29,158,117,0.1)' : 'rgba(186,117,23,0.07)',
              }}
            >
              <input type="file" className="hidden" onChange={handleFileSelect} />

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative z-10 flex flex-col items-center"
              >
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center mb-5"
                  style={{
                    background: 'rgba(29,158,117,0.12)',
                    border: '1.5px solid rgba(29,158,117,0.35)',
                  }}
                >
                  <svg
                    className="w-12 h-12"
                    style={{ color: '#0F6E56' }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>

                <h3 className="text-xl font-bold" style={{ color: '#412402' }}>
                  Drop files here
                </h3>
                <p className="mt-2" style={{ color: '#854F0B' }}>
                  or click to browse
                </p>
              </motion.div>
            </label>
          </>
        )}

        {file && !isReceiver && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3
                className="text-xl font-semibold"
                style={{ color: '#412402' }}
              >
                {truncateFileName(file.name)}

              </h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setFile(null);

                  setProgress(0);
                  setConnectionStatus('disconnected'); // or whatever your default is
                }}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: 'rgba(186,117,23,0.12)',
                  border: '1.5px solid #D4A843',
                  color: '#854F0B',
                }}
                aria-label="Reset"
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="4" x2="12" y2="12" />
                  <line x1="12" y1="4" x2="4" y2="12" />
                </svg>
              </motion.button>
            </div>


            <div className="space-y-4">
              <div className="relative group">
                <input
                  type="text"
                  className="w-full rounded-xl px-4 py-3.5 outline-none font-mono text-sm"
                  style={{
                    background: 'rgba(186,117,23,0.08)',
                    border: '1.5px solid #D4A843',
                    color: '#412402',
                  }}
                  value={link}
                  readOnly
                />
                <motion.button
                  onClick={() => {
                    navigator.clipboard.writeText(link);
                    alert('Link copied!');
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 rounded-xl font-semibold text-sm"
                  style={{ background: '#D85A30', color: '#FDF6E3' }}
                >
                  Copy Link
                </motion.button>
              </div>

              <div className="flex flex-col items-center gap-2">
                <p className="font-medium" style={{ color: '#854F0B' }}>
                  Scan QR Code to Connect
                </p>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 rounded-xl shadow-xl"
                  style={{ background: '#fff', border: '1.5px solid #D4A843' }}
                >
                  <QRCodeCanvas value={link} size={180} />
                </motion.div>
              </div>

              <div
                className="rounded-xl p-3"
                style={{ background: 'rgba(186,117,23,0.1)', border: '1px solid #D4A843' }}
              >
                {connectionStatus === 'connected' ? (
                  <p className="font-medium flex items-center justify-center gap-2" style={{ color: '#0F6E56' }}>
                    <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: '#1D9E75' }} />
                    Connected and Ready
                  </p>
                ) : (
                  <p className="flex items-center justify-center gap-2" style={{ color: '#BA7517' }}>
                    <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: '#BA7517' }} />
                    Awaiting Connection...
                  </p>
                )}
              </div>

              {progress > 0 && (
                <div className="space-y-2">
                  <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(186,117,23,0.2)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full"
                      style={{ background: 'linear-gradient(90deg, #D85A30, #1D9E75)' }}
                    />
                  </div>
                  <p className="text-right text-sm font-medium" style={{ color: '#854F0B' }}>
                    {Math.round(progress)}% Complete
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {isReceiver && (
          <div className="space-y-6">
            <div className="flex items-center relative justify-center">
              <h3 className="text-2xl font-bold text-center" style={{ color: '#412402' }}>
                Receiving File
              </h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setFile(null);
                  setProgress(0);
                  setIsReceiver(false)
                  setConnectionStatus('disconnected'); // or whatever your default is
                }}
                className="w-9 h-9 absolute right-3 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: 'rgba(186,117,23,0.12)',
                  border: '1.5px solid #D4A843',
                  color: '#854F0B',
                }}
                aria-label="Reset"
              >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="4" x2="12" y2="12" />
                  <line x1="12" y1="4" x2="4" y2="12" />
                </svg>
              </motion.button>
            </div>


            {receivedMetadata ? (
              <div className="space-y-6">
                <div
                  className="rounded-xl p-6 space-y-3"
                  style={{ background: 'rgba(186,117,23,0.08)', border: '1px solid #D4A843' }}
                >
                  <p style={{ color: '#854F0B' }}>
                    File: <span className="font-medium" style={{ color: '#412402' }}>{receivedMetadata.name}</span>
                  </p>
                  <p style={{ color: '#854F0B' }}>
                    Size: <span className="font-medium" style={{ color: '#412402' }}>{(receivedMetadata.size / (1024 * 1024)).toFixed(2)} MB</span>
                  </p>
                </div>

                {progress > 0 && (
                  <div className="space-y-2">
                    <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(186,117,23,0.2)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full"
                        style={{ background: 'linear-gradient(90deg, #1D9E75, #0F6E56)' }}
                      />
                    </div>
                    <p className="text-right text-sm font-medium" style={{ color: '#854F0B' }}>
                      {Math.round(progress)}% Complete
                    </p>
                  </div>
                )}


              </div>
            ) : (
              <div className="text-center py-12">
                <div
                  className="w-12 h-12 rounded-full animate-spin mx-auto mb-4"
                  style={{ border: '3px solid rgba(186,117,23,0.25)', borderTopColor: '#D85A30' }}
                />
                <p className="font-medium" style={{ color: '#854F0B' }}>
                  Waiting for sender to connect...
                </p>
              </div>
            )}
          </div>
        )}
      </motion.div>
      <div className="hidden lg:flex flex-1 pl-6">
        <div className="max-w-sm">
          <h1
            className="text-4xl font-extrabold leading-tight"
            style={{ color: "#412402" }}
          >
            Share Files
            <br />
            <span style={{ color: "#0F6E56" }}>
              Directly Between Devices
            </span>
          </h1>



          <div className="grid  gap-3 mt-5">
            {[
              "No File Size Limit",
              "Blazingly Fast",
              "End-to-End Encrypted",
              "No Cloud Upload",

            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-lg font-medium"
                style={{ color: "#412402" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(29,158,117,0.12)",
                    border: "1px solid rgba(29,158,117,0.25)",
                  }}
                >
                  ✓
                </div>
                {item}
              </div>
            ))}
          </div>



        </div>
      </div>
    </div >
  );
};

export default App;
