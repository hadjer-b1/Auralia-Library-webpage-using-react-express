import React from 'react';
import { MenuItem, Select, InputLabel, FormControl, Checkbox, ListItemText, OutlinedInput } from '@mui/material';

const genres = [
  'Action',
  'Adventure',
  'Assassins',
  'Biography',
  'Children',
  'Classic',
  'Comedy',
  'Cooking',
  'Crime',
  'Dark Fantasy',
  'Drama',
  'Dungeon',
  'Dystopian',
  'Fantasy',
  'Gothic',
  'Graphic Novel',
  'Historical Fiction',
  'Horror',
  'Legal Thriller',
  'leveling',
  'Isekai',
  'Mafia',
  'Manga',
  'Manhua',
  'Manhwa',
  'Martial Arts',
  'Mystery',
  'Mythology',
  'Magical Realism',
  'Military',
  'Magic',
  'Magical School',
  'Non-Fiction',
  'Paranormal',
  'Poetry',
  'Psychological Thriller',
  'Psychology',
  'Realism',
  'Revenge',
  'Romance',
  'Satire',
  'Science',
  'Sci-Fi',
  'Self-Help',
  'Short Stories',
  'Spirituality',
  'Supernatural',
  'Suspense',
  'Thriller',
  'Travel',
  'Villainy',
];

const GenreMultiSelect = ({ selectedGenres, setSelectedGenres, label }) => {
  return (
    <FormControl fullWidth>
      <InputLabel>{label}</InputLabel>
      <Select
        multiple
        value={selectedGenres}
        onChange={(e) => setSelectedGenres(e.target.value)}
        input={<OutlinedInput label={label} />}
        renderValue={(selected) => selected.join(', ')}
      >
        {genres.map((genre) => (
          <MenuItem key={genre} value={genre}>
            <Checkbox checked={selectedGenres.indexOf(genre) > -1} />
            <ListItemText primary={genre} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default GenreMultiSelect;
