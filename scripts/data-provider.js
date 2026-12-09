import {readFile} from 'fs/promisers';
/*
    Will read and parse JSON file from data
    Promises to return array
*/

const artistsPath = new URL('../data/artists.json', import.meta.url);
const galleriesPath = new URL('../data/galleries.json', import.meta.url);
const paintingsPath = new URL('../data/paintings-nested.json', import.meta.url);

let artists;
let galleries;
let paintings;

try {
  const artistsData = await readFile(artistsPath, 'utf8');
  artists = JSON.parse(artistsData);

  const galleriesData = await readFile(galleriesPath, 'utf8');
  galleries = JSON.parse(galleriesData);

  const paintingsData = await readFile(paintingsPath, 'utf8');
  paintings = JSON.parse(paintingsData);
} catch (err) {
  console.log('error reading json file', err);
}

export { artists, galleries, paintings };