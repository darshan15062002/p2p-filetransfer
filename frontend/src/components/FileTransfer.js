import React, { useEffect, useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { motion } from 'framer-motion';

const FileTransfer = () => {
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState(null);
  const [peerId, setPeerId] = useState('');
  const [isReceiver, setIsReceiver] = useState(false);
  const [receivedChunks, setReceivedChunks] = useState([]);
  const [receivedMetadata, setReceivedMetadata] = useState(null);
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
    e.preventDefault?.();
    const file = e.target?.files?.[0];
    if (file) {
      setFile(file);
    }
  };

  const connectToPeer = async (peerId) => {
    try {
      if (!socket) return;
      const offer = await peerConnection.current.createOffer();
      await peerConnection.current.setLocalDescription(offer);
      socket?.send(JSON.stringify({ type: 'signal', to: peerId, signal: offer }));
    } catch (error) {
      console.log("Error sending offer to peer", error);
    }
  };

  const sendFile = async () => {
    if (!file || !dataChannelRef.current) return;
    const CHUNK_SIZE = 262144;
    let offset = 0;

    const fileMetadata = {
      type: 'metadata',
      name: file.name,
      size: file.size,
      fileType: file.type,
    };
    if (dataChannelRef.current.bufferedAmount > 1048576) {
      setTimeout(readNextChunk, 10);
      return;
    }
    dataChannelRef.current.bufferedAmountLowThreshold = 65536;
    dataChannelRef?.current?.send(JSON.stringify(fileMetadata));

    const MAX_BUFFER = 1024 * 1024;
    const readNextChunk = async () => {
      while (
        offset < file.size &&
        dataChannelRef.current.bufferedAmount < MAX_BUFFER
      ) {
        const slice = file.slice(offset, offset + CHUNK_SIZE);
        const buffer = await slice.arrayBuffer();
        dataChannelRef.current.send(buffer);
        offset += buffer.byteLength;
        setProgress((offset / file.size) * 100);
      }

      if (offset >= file.size) {
        dataChannelRef.current.send(JSON.stringify({ type: 'complete' }));
        return;
      }
      setTimeout(readNextChunk, 10);
    };

    readNextChunk();
  };

  useEffect(() => {
    if (!peerConnection.current && !peerId && !socket) return;

    peerConnection.current.onicecandidate = async (event) => {
      socket?.send(JSON.stringify({ type: 'signal', to: peerId, signal: { type: 'candidate', candidate: event.candidate } }));
    };
    peerConnection.current.onconnectionstatechange = (event) => {
      console.log('Connection state:', peerConnection.current.connectionState);
    };

    peerConnection.current.ondatachannel = (event) => {
      const rdc = event.channel;
      let fileChunks = [];
      let fileMetadata = null;

      rdc.onmessage = (e) => {
        try {
          if (typeof e.data === 'string') {
            const data = JSON.parse(e.data);
            if (data.type === 'metadata') {
              fileMetadata = data;
              fileChunks = [];
              setReceivedMetadata(data);
              setReceivedChunks([]);
            }
            if (data.type === 'complete') {
              const blob = new Blob(fileChunks, {
                type: fileMetadata?.fileType || 'application/octet-stream',
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = fileMetadata?.name || 'downloaded_file';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
              fileChunks = [];
              fileMetadata = null;
              setReceivedChunks([]);
            }
          } else {
            fileChunks.push(e.data);
            setReceivedChunks((chunks) => [...chunks, e.data]);
            if (fileMetadata) {
              const totalReceived = fileChunks.reduce(
                (acc, chunk) => acc + chunk.byteLength,
                0
              );
              const progress = (totalReceived / fileMetadata.size) * 100;
              setProgress(progress);
            }
          }
        } catch (error) {
          console.error('Error in onmessage:', error);
        }
      };
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peerConnection.current, peerId, dataChannelRef.current]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const peerIdFromUrl = urlParams.get('peerId');
    setIsReceiver(!!peerIdFromUrl);
    setPeerId(peerIdFromUrl);

    setTimeout(() => {
      if (peerIdFromUrl && peerConnection.current && dataChannelRef.current && socket && myId) {
        connectToPeer(peerIdFromUrl);
      }
    }, 4000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peerConnection.current, dataChannelRef.current, socket, myId]);

  useEffect(() => {
    let pc = new RTCPeerConnection({
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        { urls: 'turn:relay.metered.ca:80', username: 'free', credential: 'free' },
        { urls: 'turn:openrelay.metered.ca:80', username: 'open', credential: 'open' },
        { urls: 'turn:relay1.expressturn.com:3480', username: '000000002069862758', credential: 'GBEdGy0Ha0BrIih3gt1GcwZiegk=' },
      ],
    });
    let dc = pc.createDataChannel('fileTransfer');
    peerConnection.current = pc;
    dataChannelRef.current = dc;

    dc.onopen = () => {
      setConnectionStatus('connected');
    };
    dc.onclose = () => {
      setConnectionStatus('disconnected');
    };

    const _socket = new WebSocket('https://p2p-filetransfer.onrender.com');
    setSocket(_socket);

    _socket.onmessage = async (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'connect') {
          setMyId(data.clientId);
        } else if (data.type === 'signal') {
          if (data.signal.type === 'offer') {
            setPeerId(data.from);
            await peerConnection?.current?.setRemoteDescription(data.signal);
            const answer = await peerConnection.current.createAnswer();
            await peerConnection.current.setLocalDescription(answer);
            _socket?.send(JSON.stringify({ type: 'signal', to: data.from, signal: answer }));
          } else if (data.signal.type === 'answer') {
            await peerConnection?.current?.setRemoteDescription(data.signal);
          } else if (data.signal.type === 'candidate') {
            if (!data.signal.candidate) return;
            await peerConnection.current.addIceCandidate(data.signal.candidate);
          }
        }
      } catch (error) {
        console.log(error);
      }
    };
  }, []);

  useEffect(() => {
    connectionStatus === 'connected' && sendFile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionStatus]);

  const link = `${window.location.origin}/?peerId=${myId}`;

  const truncateFileName = (name, maxLength = 25) => {
    const dotIndex = name.lastIndexOf('.');
    if (dotIndex === -1 || name.length <= maxLength) return name;
    const ext = name.slice(dotIndex);
    const base = name.slice(0, dotIndex);
    return `${base.slice(0, maxLength - ext.length - 3)}...${ext}`;
  };

  return (
    <motion.div
      className="w-full max-w-md rounded-3xl p-8"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {!file && !isReceiver && (
        <>
          <div className="mb-4">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-heading)' }}>
              Send Files
            </h2>
            <p className="mt-2 text-lg" style={{ color: 'var(--color-text-muted)' }}>
              Share files directly between devices.
            </p>
          </div>

          <label
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className="relative overflow-hidden flex flex-col items-center justify-center rounded-3xl h-72 cursor-pointer transition-all duration-300 border border-dashed"
            style={{
              borderColor: isDragActive ? 'var(--color-accent-blue)' : 'var(--color-border)',
              background: isDragActive ? 'rgba(59, 139, 212, 0.05)' : 'transparent',
            }}
          >
            <input type="file" className="hidden" onChange={handleFileSelect} />
            <motion.div whileHover={{ scale: 1.02 }} className="relative z-10 flex flex-col items-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                style={{
                  background: 'rgba(59, 139, 212, 0.06)',
                  border: '1px solid var(--color-accent-blue-border)',
                }}
              >
                <svg className="w-10 h-10" style={{ color: 'var(--color-accent-blue)' }} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold" style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-heading)' }}>
                Drop files here
              </h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                or click to browse
              </p>
            </motion.div>
          </label>
        </>
      )}

      {file && !isReceiver && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold font-mono text-ellipsis overflow-hidden whitespace-nowrap max-w-[80%]" style={{ color: 'var(--color-text-primary)' }}>
              {truncateFileName(file.name)}
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setFile(null); setProgress(0); setConnectionStatus('disconnected'); }}
              className="w-9 h-9 rounded-md flex items-center justify-center transition-colors"
              style={{ background: 'transparent', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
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
                className="w-full rounded-md px-4 py-3.5 outline-none font-mono text-sm"
                style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                value={link}
                readOnly
              />
              <motion.button
                onClick={() => { navigator.clipboard.writeText(link); alert('Link copied!'); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-md font-semibold text-xs btn-primary"
              >
                Copy Link
              </motion.button>
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>
                Scan QR Code to Connect
              </p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 rounded-md"
                style={{ background: '#fff', border: '1px solid var(--color-border)' }}
              >
                <QRCodeCanvas value={link} size={150} />
              </motion.div>
            </div>

            <div className="rounded-md p-3" style={{ background: 'rgba(59, 139, 212, 0.05)', border: '1px solid var(--color-accent-blue-border)' }}>
              {connectionStatus === 'connected' ? (
                <p className="font-mono text-xs flex items-center justify-center gap-2" style={{ color: 'var(--color-accent-blue)' }}>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--color-accent-blue)' }} />
                  Connected and Ready
                </p>
              ) : (
                <p className="font-mono text-xs flex items-center justify-center gap-2" style={{ color: 'var(--color-text-muted)' }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: 'var(--color-text-dimmed)' }} />
                  Awaiting Connection...
                </p>
              )}
            </div>

            {progress > 0 && (
              <div className="space-y-1.5">
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full" style={{ background: 'var(--color-accent-amber)' }} />
                </div>
                <p className="text-right text-xs font-mono font-medium" style={{ color: 'var(--color-accent-amber)' }}>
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
            <h3 className="text-xl font-bold text-center" style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-heading)' }}>
              Receiving File
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setFile(null); setProgress(0); setIsReceiver(false); setConnectionStatus('disconnected'); }}
              className="w-9 h-9 absolute right-0 rounded-md flex items-center justify-center transition-colors"
              style={{ background: 'transparent', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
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
              <div className="rounded-md p-5 space-y-2.5" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  File: <span className="font-mono" style={{ color: 'var(--color-text-primary)' }}>{receivedMetadata.name}</span>
                </p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  Size: <span className="font-mono" style={{ color: 'var(--color-text-primary)' }}>{(receivedMetadata.size / (1024 * 1024)).toFixed(2)} MB</span>
                </p>
              </div>
              {progress > 0 && (
                <div className="space-y-1.5">
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full" style={{ background: 'var(--color-accent-amber)' }} />
                  </div>
                  <p className="text-right text-xs font-mono font-medium" style={{ color: 'var(--color-accent-amber)' }}>
                    {Math.round(progress)}% Complete
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-10 h-10 rounded-full animate-spin mx-auto mb-4" style={{ border: '2px solid var(--color-border)', borderTopColor: 'var(--color-accent-blue)' }} />
              <p className="font-mono text-sm" style={{ color: 'var(--color-text-muted)' }}>
                Waiting for sender to connect...
              </p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default FileTransfer;
