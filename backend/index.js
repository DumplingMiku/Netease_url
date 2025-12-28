require('dotenv').config();

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const https = require('https');
const archiver = require('archiver');
// const { Readable } = require('stream'); // Removed
// const FlacMetadata = require('flac-metadata').FlacMetadata; // Removed
// const Picture = require('flac-metadata').Picture; // Removed
// const vorbis = require('flac-metadata').vorbis; // Removed
// const NodeID3 = require('node-id3'); // Removed

const app = express();
const port = 3001;

// Create an https agent to bypass SSL verification
const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increase limit for receiving track data

const MUSIC_API_BASE_URL = process.env.MUSIC_API_BASE_URL;

// Helper function to fetch a URL and return a buffer
const fetchBuffer = async (url) => {
  const response = await fetch(url, { agent: httpsAgent });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }
  return response.buffer();
};

// Packaged download endpoint (Stable version - with info.txt)
app.post('/api/download/packaged', async (req, res) => {
    const { tracks } = req.body;
    if (!tracks || !Array.isArray(tracks) || tracks.length === 0) {
        return res.status(400).send('No tracks provided');
    }

    console.log(`\nStarting stable package download for ${tracks.length} track(s)...`);
    const archive = archiver('zip', { zlib: { level: 9 } });

    res.attachment('music_package_stable.zip'); // Name changed for clarity
    archive.pipe(res);

    archive.on('finish', () => {
        console.log('Stable ZIP archive finalized and sent.');
    });

    for (const [index, track] of tracks.entries()) {
        const progress = `[${index + 1}/${tracks.length}]`;
        try {
            console.log(`${progress} Processing track: ${track.name}`);
            const artists = track.ar.map(a => a.name).join(', ');
            const fileName = `${artists} - ${track.name}`;

            console.log(`${progress} Fetching audio for ${track.name}...`);
            const audioBuffer = await fetchBuffer(track.playUrl);

            console.log(`${progress} Fetching cover art for ${track.name}...`);
            const imageBuffer = await fetchBuffer(track.al.picUrl);

            // Create info.txt file content
            const infoContent = `歌曲名 (Title): ${track.name}\n藝人 (Artist): ${artists}\n專輯 (Album): ${track.al.name}\n`;
            
            console.log(`${progress} Adding files to ZIP...`);
            archive.append(audioBuffer, { name: `${fileName}.flac` });
            archive.append(track.lyrics, { name: `${fileName}.lrc` });
            archive.append(imageBuffer, { name: `${fileName}.jpg` });
            archive.append(infoContent, { name: `${fileName}.txt` });

            console.log(`${progress} Finished processing ${track.name}.`);

        } catch (error) {
            console.error(`${progress} Failed to process track ${track.name}:`, error);
            archive.append(`Failed to process track: ${track.name}\nError: ${error.message}`, { name: `${track.name}-ERROR.txt` });
        }
    }

    console.log('All tracks processed. Finalizing stable ZIP archive...');
    archive.finalize();
});

// Generic POST proxy for other endpoints (/search, /detail, /lyric, /url, etc.)
app.post('/api/music/:endpoint', async (req, res) => {
  const { endpoint } = req.params;
  const targetUrl = `${MUSIC_API_BASE_URL}/${endpoint}`;
  console.log(`[Proxy] Making POST request to: ${targetUrl} with body:`, req.body);

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
      agent: httpsAgent,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Proxy] Error from upstream API (${targetUrl}): ${response.status} - ${errorText}`);
      return res.status(response.status).send(errorText);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(`[Proxy] Proxy error for ${targetUrl}:`, error);
    res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
});


app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
