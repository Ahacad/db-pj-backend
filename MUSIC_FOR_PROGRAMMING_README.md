# musicForProgramming(); - Clone Project

A complete clone of musicforprogramming.net - a minimalist web application for listening to curated ambient music mixes while programming.

## Features

- **Retro Terminal Design**: Minimalist, code-editor aesthetic with green-on-black color scheme
- **Custom Audio Player**: HTML5-based audio player with progress tracking
- **Keyboard Controls**: Full keyboard navigation for enhanced productivity
- **Episode Management**: Browse and select from multiple music episodes
- **Responsive Design**: Works on desktop and mobile devices
- **RESTful API**: Complete backend API for episode management

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MySQL** database with Knex.js ORM
- RESTful API architecture

### Frontend
- **HTML5** for structure
- **CSS3** for styling (retro/terminal aesthetic)
- **Vanilla JavaScript** for functionality
- HTML5 Audio API for playback

## Project Structure

```
.
├── api/
│   └── episodes.js          # Episode API endpoints
├── routes/
│   └── episodes.js          # Episode routes
├── public/
│   ├── index.html           # Main HTML page
│   ├── styles.css           # CSS styling
│   └── app.js               # Frontend JavaScript
├── database.sql             # Database schema and sample data
├── app.js                   # Express app configuration
└── pool.js                  # Database connection pooling
```

## Database Schema

### Episodes Table
- `id` - Unique identifier
- `episode_number` - Episode number (e.g., "01", "02")
- `title` - Episode title/artist name
- `description` - Episode description
- `audio_url` - URL to audio file
- `duration` - Duration in seconds
- `track_listing` - Newline-separated track list
- `created_at` - Timestamp

## API Endpoints

### Get All Episodes
```
GET /api/episodes
```
Returns array of all episodes, ordered by episode number.

### Get Episode by ID
```
GET /api/episodes/:id
```
Returns a specific episode by ID.

### Get Episode by Number
```
GET /api/episodes/number/:number
```
Returns a specific episode by episode number (e.g., "01").

### Create Episode
```
POST /api/episodes
Content-Type: application/json

{
  "episode_number": "04",
  "title": "Artist Name",
  "description": "Episode description",
  "audio_url": "https://example.com/audio.mp3",
  "duration": 3600,
  "track_listing": "Track 1\nTrack 2\nTrack 3"
}
```

### Update Episode
```
PUT /api/episodes/:id
Content-Type: application/json

{
  "episode_number": "04",
  "title": "Updated Title",
  ...
}
```

### Delete Episode
```
DELETE /api/episodes/:id
```

## Keyboard Controls

| Key | Action |
|-----|--------|
| `SPACE` | Play/Pause current episode |
| `↑` / `↓` | Navigate through episode list |
| `←` / `→` | Seek backward/forward 10 seconds |
| `N` | Next episode |
| `P` | Previous episode |

## Setup Instructions

### 1. Database Setup

Run the SQL script to create the database schema:

```bash
mysql -u your_user -p your_database < database.sql
```

Or import the schema manually from `database.sql`.

### 2. Configure Database Connection

Update `pool.js` with your database credentials:

```javascript
const poolwrite = require("knex")({
  client: "mysql",
  connection: {
    host: "your_host",
    port: "3306",
    user: "your_user",
    password: "your_password",
    database: "your_database",
  },
});
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Usage

1. **Browse Episodes**: Scroll through the episode list or use arrow keys to navigate
2. **Select Episode**: Click an episode or press SPACE when selected
3. **Play/Pause**: Click the play button or press SPACE
4. **Navigate**: Use keyboard shortcuts for efficient control
5. **Progress Bar**: Click anywhere on the progress bar to seek

## Design Philosophy

The design mimics a programming IDE/terminal with:
- Monospace font (Courier New)
- Green-on-black color scheme (#00ff00 on #0a0a0a)
- Comment-style section headers (e.g., `// Introduction ————`)
- Minimalist, text-focused interface
- Subtle glow effects on interactive elements

## Sample Data

The database includes 3 sample episodes by default:
- Episode 01: datassette
- Episode 02: PINKCOURTESYPHONE
- Episode 03: Datassette

## Future Enhancements

Potential features to add:
- User authentication and playlists
- Volume control
- Shuffle and repeat modes
- Episode search and filtering
- Mobile app version
- Social sharing features
- Dark/light theme toggle
- Analytics and listening statistics

## Credits

This is a clone project inspired by [musicforprogramming.net](https://musicforprogramming.net), created for educational purposes.

## License

MIT License - See LICENSE file for details
