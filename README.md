# COMP 3612 Assignment 3

## Overview
A JSON API for querying an art museum data like artists, galleries and paintings. It supports filters for id, country, year, titles, and color. Returns data in JSON.

## Built With
* **Node.js** JS Runtime
* **Express 5** — Routing
* **Render.com** — Live hosting: https://comp-3612-assignment-3-zn4a.onrender.com

## API Endpoints
| Endpoint | Description |
| :--- | :--- |
| `/api/paintings` | Get all paintings |
| `/api/painting/:id` | Get matching single painting with that id |
| `/api/painting/gallery/:id` | Get all paintings in the specified gallery |
| `/api/painting/artist/:id` | Get all paintings by the specified artist |
| `/api/painting/year/:min/:max` | Get all paintings whose `yearOfWork` is between `:min` and `:max` |
| `/api/painting/title/:text` | Get all paintings whose title contains `:text` (case-insensitive) |
| `/api/painting/color/:name` | Get all paintings with a dominant color matching `:name` (case-insensitive) |
| `/api/artists` | Get all artists |
| `/api/artists/:country` | Get all artists from the specified country (case-insensitive) |
| `/api/galleries` | Get all galleries |
| `/api/galleries/:country` | Get all galleries from the specified country (case-insensitive) |

##  Testing

### Paintings
* [/api/paintings](https://comp-3612-assignment-3-zn4a.onrender.com/api/paintings)
* [/api/painting/433](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/433)
* [/api/painting/43374534856](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/43374534856)
* [/api/painting/gallery/7](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/gallery/7)
* [/api/painting/gallery/43374534856](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/gallery/43374534856)
* [/api/painting/artist/106](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/artist/106)
* [/api/painting/artist/43374534856](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/artist/43374534856)
* [/api/painting/year/1850/1900](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/year/1850/1900)
* [/api/painting/year/2200/2400](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/year/2200/2400)
* [/api/painting/title/self](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/title/self)
* [/api/painting/title/dfjkghdfkgh](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/title/dfjkghdfkgh)
* [/api/painting/color/NAPA](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/color/NAPA)
* [/api/painting/color/coffee%20bean](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/color/coffee%20bean)
* [/api/painting/color/kcvhvxchbkcj](https://comp-3612-assignment-3-zn4a.onrender.com/api/painting/color/kcvhvxchbkcj)

### Artists
* [/api/artists](https://comp-3612-assignment-3-zn4a.onrender.com/api/artists)
* [/api/artists/Netherlands](https://comp-3612-assignment-3-zn4a.onrender.com/api/artists/Netherlands)
* [/api/artists/sdfjjsdf](https://comp-3612-assignment-3-zn4a.onrender.com/api/artists/sdfjjsdf)

### Galleries
* [/api/galleries](https://comp-3612-assignment-3-zn4a.onrender.com/api/galleries)
* [/api/galleries/france](https://comp-3612-assignment-3-zn4a.onrender.com/api/galleries/france)
* [/api/galleries/kcvhvxchbkcj](https://comp-3612-assignment-3-zn4a.onrender.com/api/galleries/kcvhvxchbkcj)