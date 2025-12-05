# Ultimate Frisbee Association Team Map

An interactive web visualization of UFA (Ultimate Frisbee Association) teams with detailed statistics, game analysis, and roster information.

## Features

- **Interactive Map View**: Geographic visualization of all UFA teams across North America
- **Team Statistics**: Detailed win-loss records and division standings
- **Performance Analytics**: 
  - Game-by-game point differential chart
  - Endzone shot chart showing goal reception locations
  - Goal assists network (Sankey diagram)
  - Current roster with years of experience
- **Video Screencast**: Embedded project demonstration and walkthrough

## Technologies Used

- **HTML5/CSS3**: Structure and styling
- **JavaScript**: Interactive functionality
- **D3.js**: Data visualization and charts
- **TopoJSON**: Map rendering
- **UFA Stats API**: Real-time team and player data

## Installation

1. Clone or download this repository
2. Ensure all files are in the same directory:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `logos/` folder (with team logos)

3. Open `index.html` in a web browser

No build process or server required - runs entirely in the browser!

## Usage

### Viewing the Map
- Hover over team logos to see quick stats
- Click on any team to view detailed analytics

### Team Detail View
- **Chart 1**: Point differential across the 2025 season
- **Chart 2**: Spatial distribution of goal receptions in the endzone
- **Chart 3**: Interactive assists network - click players to filter connections
- **Chart 4**: Complete roster sorted by years with the team

### Video Screencast
Click the "🎥 Project Screencast" button on the main map to watch the project walkthrough.

## Configuration

### API Data
This project fetches live data from the UFA Stats API:
- Team statistics (wins, losses, standings)
- Game results and events
- Player rosters
- Goal data

Data is automatically updated for the 2025 season.

## File Structure

```
project/
├── index.html          # Main HTML structure
├── styles.css          # All styling and layout
├── script.js           # Data fetching and visualization logic
└── logos/              # Team logo images
    ├── atlanta_hustle.png
    ├── austin_sol.png
    └── ...
```

## Credits

- Data provided by [UFA Stats API](https://www.backend.ufastats.com)
- Map data from [US Atlas](https://github.com/topojson/us-atlas)
- Visualization built with [D3.js](https://d3js.org/)


---

**Questions or Issues?** Feel free to open an issue or contribute to the project!