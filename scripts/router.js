import { artists, galleries, paintings } from './data-provider.js';

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
  return { message: msg };
};

// artist routes
const handleArtistRoutes = (app) => {
  app.get('/api/artists', (req, resp) => {
    resp.json(artists);
  });

  app.get('/api/artists/:country', (req, resp) => {
    const countryToFind = req.params.country.toLowerCase();
    const matches = artists.filter(
      (a) => a.Nationality.toLowerCase() === countryToFind
    );

    if (matches.length > 0) {
      resp.json(matches);
    } else {
      resp.status(404).json(jsonMessage(`No artists found for ${req.params.country}`));
    }
  });
};

// gallery routes
const handleGalleryRoutes = (app) => {
  app.get('/api/galleries', (req, resp) => {
    resp.json(galleries);
  });

  app.get('/api/galleries/:country', (req, resp) => {
    const countryToFind = req.params.country.toLowerCase();
    const matches = galleries.filter(
      (g) => g.GalleryCountry.toLowerCase() === countryToFind
    );

    if (matches.length > 0) {
      resp.json(matches);
    } else {
      resp.status(404).json(jsonMessage(`No galleries found for ${req.params.country}`));
    }
  });
};

// painting routes
const handlePaintingRoutes = (app) => {
  app.get('/api/paintings', (req, resp) => {
    resp.json(paintings);
  });

  app.get('/api/painting/:id', (req, resp) => {
    const idToFind = Number(req.params.id);
    const match = paintings.find((p) => p.paintingID === idToFind);

    if (match) {
      resp.json(match);
    } else {
      resp.status(404).json(jsonMessage(`Painting ${req.params.id} not found`));
    }
  });

  app.get('/api/painting/gallery/:id', (req, resp) => {
    const galleryId = Number(req.params.id);
    const matches = paintings.filter((p) => p.gallery.galleryID === galleryId);

    if (matches.length > 0) {
      resp.json(matches);
    } else {
      resp.status(404).json(jsonMessage(`No paintings found for gallery ${req.params.id}`));
    }
  });

  app.get('/api/painting/artist/:id', (req, resp) => {
    const artistId = Number(req.params.id);
    const matches = paintings.filter((p) => p.artist.artistID === artistId);

    if (matches.length > 0) {
      resp.json(matches);
    } else {
      resp.status(404).json(jsonMessage(`No paintings found for artist ${req.params.id}`));
    }
  });

  app.get('/api/painting/year/:min/:max', (req, resp) => {
    const min = Number(req.params.min);
    const max = Number(req.params.max);
    const matches = paintings.filter(
      (p) => p.yearOfWork >= min && p.yearOfWork <= max
    );

    if (matches.length > 0) {
      resp.json(matches);
    } else {
      resp.status(404).json(jsonMessage(`No paintings found between ${min} and ${max}`));
    }
  });

  app.get('/api/painting/title/:text', (req, resp) => {
    const textToFind = req.params.text.toLowerCase();
    const matches = paintings.filter(
      (p) => p.title.toLowerCase().includes(textToFind)
    );

    if (matches.length > 0) {
      resp.json(matches);
    } else {
      resp.status(404).json(jsonMessage(`No paintings found with title containing ${req.params.text}`));
    }
  });

  app.get('/api/painting/color/:name', (req, resp) => {
    const colorToFind = req.params.name.toLowerCase();
    const matches = paintings.filter((p) =>
      p.details.annotation.dominantColors.some(
        (c) => c.name.trim().toLowerCase() === colorToFind
      )
    );

    if (matches.length > 0) {
      resp.json(matches);
    } else {
      resp.status(404).json(jsonMessage(`No paintings found with color ${req.params.name}`));
    }
  });
};

export {
  handleArtistRoutes,
  handleGalleryRoutes,
  handlePaintingRoutes
};