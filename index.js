import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

// Enable CORS for all routes
app.use(cors());

// Version check endpoint
app.get('/version', (req, res) => {
    const queryParams = req.query;
    const appName = queryParams.app || null;
    const clientVersion = queryParams.version || null;

    // Hardcoded apps data
    const apps = {
        pickerio: {
            latest_version: '1.0',
            download_url: 'https://example.com/downloads/pickerio-latest.apk'
        }
    };

    // App not found or invalid parameters
    if (!appName || !apps[appName]) {
        return res.status(404).json({
            status: 'false',
            message: 'App not found or invalid parameters'
        });
    }

    const appData = apps[appName];
    const latestVersion = appData.latest_version;

    let payload;

    // Version comparison
    if (clientVersion == latestVersion) {
        payload = {
            status: 'success',
            message: 'Version is compatible',
            latest_version: latestVersion
        };
    } else {
        payload = {
            status: 'false',
            message: 'Update required',
            download_url: appData.download_url,
            latest_version: latestVersion
        };
    }

    // Send JSON response
    res.json(payload);
});

// Start server
app.listen(PORT, () => {
    console.log(`Pickerio API running at http://localhost:${PORT}`);
});
