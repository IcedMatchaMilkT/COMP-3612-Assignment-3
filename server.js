import express from 'express';
import * as router from './scripts/router.js';

const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, resp) => {
  resp.json({
    message: 'COMP 3612 Art API is running. See README for available endpoints.'
  });
});

router.handleArtistRoutes(app);
router.handleGalleryRoutes(app);
router.handlePaintingRoutes(app);

app.use((req, resp) => {
  resp.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

app.listen(port, () => {
  console.log('Server running at port=' + port);
});