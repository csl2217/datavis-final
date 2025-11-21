// Team data with UFA team IDs mapped
const teamsData = [
    { name: "Atlanta Hustle", city: "Atlanta", state: "GA", lat: 33.7537, lon: -84.3863, div: "South", logo: "logos/atlanta_hustle.png", teamID: "hustle" },
    { name: "Austin Sol", city: "Austin", state: "TX", lat: 30.3150, lon: -97.8340, div: "South", logo: "logos/austin_sol.png", teamID: "sol" },
    { name: "Boston Glory", city: "Boston", state: "MA", lat: 42.4184, lon: -71.1062, div: "East", logo: "logos/boston_glory.png", teamID: "glory" },
    { name: "Carolina Flyers", city: "Charlotte", state: "NC", lat: 35.2271, lon: -80.8431, div: "South", logo: "logos/carolina_flyers.png", teamID: "flyers" },
    { name: "Chicago Union", city: "Chicago", state: "IL", lat: 41.8781, lon: -87.6298, div: "Central", logo: "logos/chicago_union.png", teamID: "union" },
    { name: "Colorado Summit", city: "Denver", state: "CO", lat: 39.7392, lon: -104.9903, div: "West", logo: "logos/colorado_summit.png", teamID: "summit" },
    { name: "DC Breeze", city: "Washington", state: "DC", lat: 38.9072, lon: -77.0369, div: "East", logo: "logos/dc_breeze.png", teamID: "breeze" },
    { name: "Detroit Mechanix", city: "Detroit", state: "MI", lat: 42.3314, lon: -83.0458, div: "Central", logo: "logos/detroit_mechanix.png", teamID: "mechanix" },
    { name: "Houston Havoc", city: "Houston", state: "TX", lat: 29.7604, lon: -95.3698, div: "South", logo: "logos/houston_havoc.png", teamID: "havoc" },
    { name: "Indianapolis AlleyCats", city: "Indianapolis", state: "IN", lat: 39.7684, lon: -86.1581, div: "Central", logo: "logos/indianapolis_alleycats.png", teamID: "alleycats" },
    { name: "Los Angeles Aviators", city: "Los Angeles", state: "CA", lat: 34.0522, lon: -118.2437, div: "South", logo: "logos/los_angeles_aviators.png", teamID: "aviators" },
    { name: "Madison Radicals", city: "Madison", state: "WI", lat: 43.0731, lon: -89.4012, div: "Central", logo: "logos/madison_radicals.png", teamID: "radicals" },
    { name: "Minnesota Wind Chill", city: "Saint Paul", state: "MN", lat: 44.9537, lon: -93.0900, div: "Central", logo: "logos/minnesota_wind_chill.png", teamID: "windchill" },
    { name: "Montreal Royal", city: "Montreal", state: "QC", lat: 45.5017, lon: -73.5673, div: "East", logo: "logos/montreal_royal.png", teamID: "royal" },
    { name: "New York Empire", city: "New York City", state: "NY", lat: 40.7128, lon: -74.0060, div: "East", logo: "logos/new_york_empire.png", teamID: "empire" },
    { name: "Oakland Spiders", city: "Oakland", state: "CA", lat: 37.8044, lon: -122.2711, div: "West", logo: "logos/oakland_spiders.png", teamID: "spiders" },
    { name: "Oregon Steel", city: "Portland", state: "OR", lat: 45.5051, lon: -122.6750, div: "West", logo: "logos/oregon_steel.png", teamID: "steel" },
    { name: "Philadelphia Phoenix", city: "Philadelphia", state: "PA", lat: 39.9526, lon: -75.1652, div: "East", logo: "logos/philadelphia_phoenix.png", teamID: "phoenix" },
    { name: "Pittsburgh Thunderbirds", city: "Pittsburgh", state: "PA", lat: 40.4406, lon: -79.9959, div: "Central", logo: "logos/pittsburgh_thunderbirds.png", teamID: "thunderbirds" },
    { name: "Salt Lake Shred", city: "Salt Lake City", state: "UT", lat: 40.7608, lon: -111.8910, div: "West", logo: "logos/salt_lake_shred.png", teamID: "shred" },
    { name: "San Diego Growlers", city: "San Diego", state: "CA", lat: 32.7157, lon: -117.1611, div: "South", logo: "logos/san_diego_growlers.png", teamID: "growlers" },
    { name: "Seattle Cascades", city: "Seattle", state: "WA", lat: 47.6062, lon: -122.3321, div: "West", logo: "logos/seattle_cascades.png", teamID: "cascades" },
    { name: "Toronto Rush", city: "Toronto", state: "ON", lat: 43.6532, lon: -79.3832, div: "East", logo: "logos/toronto_rush.png", teamID: "rush" },
    { name: "Vegas Bighorns", city: "Las Vegas", state: "NV", lat: 36.1699, lon: -115.1398, div: "West", logo: "logos/vegas_bighorns.png", teamID: "bighorns" }
];

let currentTeam = null;
let teamStats = {};

// Fetch team stats from UFA API
async function fetchTeamStats() {
    try {
        // Get current year
        const currentYear = 2025;
        
        // Fetch teams data for current year
        const response = await fetch(`https://www.backend.ufastats.com/api/v1/teams?years=${currentYear}`);
        const data = await response.json();
        
        // Create a map of teamID to stats
        if (data && data.data) {
            data.data.forEach(team => {
                teamStats[team.teamID] = {
                    wins: team.wins,
                    losses: team.losses,
                    ties: team.ties,
                    standing: team.standing,
                    division: team.division.name
                };
            });
        }
        
        console.log("Team stats loaded:", teamStats);
    } catch (error) {
        console.error("Error fetching team stats:", error);
    }
}
// Fetch all games for the selected team in the current season
// Fixed version – correct date range + anti-mangling
async function fetchTeamGames(teamID) {
    const currentYear = 2025;
    const dateRange = `${currentYear}-01-01:${currentYear}-12-31`;
    const url = `https://www.backend.ufastats.com/api/v1/games?teamIDs=${teamID}&date=${encodeURIComponent(dateRange)}`;
    
    console.log(`Fetching: ${url}`);
    const response = await fetch(url);
    const data = await response.json();
    console.log(`API Response:`, data);

    if (!data?.data || data.data.length === 0) {
        console.error("API returned no games");
        return [];
    }

    console.log(`Total games returned: ${data.data.length}`);

    return data.data
        .map(game => {
            // API returns homeTeamID and awayTeamID as strings, not objects
            const isHome = game.homeTeamID === teamID;
            const oppTeamID = isHome ? game.awayTeamID : game.homeTeamID;
            
            const ourScore = isHome ? game.homeScore : game.awayScore;
            const oppScore = isHome ? game.awayScore : game.homeScore;

            // Only skip if status is explicitly "Upcoming"
            if (game.status === "Upcoming") {
                return null;
            }

            // Find opponent team data from our teamsData array
            const opponentData = teamsData.find(t => t.teamID === oppTeamID);
            
            // Get opponent info
            const opponentName = opponentData?.name || oppTeamID;
            const opponentLogo = opponentData?.logo || `https://via.placeholder.com/30x30/667eea/ffffff?text=${oppTeamID.substring(0,3).toUpperCase()}`;

            return {
                date: new Date(game.startTimestamp),
                pointDiff: ourScore - oppScore,
                result: ourScore > oppScore ? 'win' : (ourScore < oppScore ? 'loss' : 'tie'),
                opponentLogo: opponentLogo,
                opponentName: opponentName,
                opponentID: oppTeamID,
                status: game.status
            };
        })
        .filter(Boolean)
        .sort((a, b) => a.date - b.date);
}
// Map dimensions
const width = document.getElementById('map-container').clientWidth;
const height = 600;

// Create SVG for map
const svg = d3.select("#map-container")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

// Create projection
const projection = d3.geoAlbersUsa()
    .translate([width / 2, height / 2])
    .scale(1000);

const path = d3.geoPath().projection(projection);

// Tooltip
const tooltip = d3.select("#tooltip");

// Initialize the map
async function initMap() {
    // First fetch team stats
    await fetchTeamStats();
    
    // Then load and draw the map
    d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json").then(us => {
        const states = topojson.feature(us, us.objects.states);

        // Draw states
        svg.append("g")
            .selectAll("path")
            .data(states.features)
            .enter()
            .append("path")
            .attr("class", "state")
            .attr("d", path);

        // Draw team circles
        const teams = svg.append("g")
            .selectAll("g")
            .data(teamsData)
            .enter()
            .append("g")
            .attr("class", "team")
            .attr("transform", d => {
                const coords = projection([d.lon, d.lat]);
                return coords ? `translate(${coords[0]},${coords[1]})` : null;
            })
            .style("cursor", "pointer")
            .on("click", function(event, d) {
                showTeamView(d);
            })
            .on("mouseover", function(event, d) {
                const stats = teamStats[d.teamID];
                let tooltipHTML = `<strong>${d.name}</strong><br>${d.city}, ${d.state}`;
                
                if (stats) {
                    tooltipHTML += `<br><br><strong>Record:</strong> ${stats.wins}-${stats.losses}`;
                    if (stats.ties > 0) {
                        tooltipHTML += `-${stats.ties}`;
                    }
                    tooltipHTML += `<br><strong>Standing:</strong> #${stats.standing} in ${stats.division}`;
                } else {
                    tooltipHTML += `<br><br><em>Stats unavailable</em>`;
                }
                
                tooltip
                    .style("opacity", 1)
                    .html(tooltipHTML)
                    .style("left", (event.pageX + 10) + "px")
                    .style("top", (event.pageY - 10) + "px");
            })
            .on("mouseout", function() {
                tooltip.style("opacity", 0);
            });

        teams.append("image")
            .attr("xlink:href", d => d.logo)
            .attr("x", -12.5)
            .attr("y", -12.5)
            .attr("width", 25)
            .attr("height", 25)
            .attr("clip-path", "circle(12.5px at 12.5px 12.5px)");

        teams.append("text")
            .attr("class", "team-label")
            .attr("text-anchor", "middle")
            .attr("dy", 18)
            .text(d => d.city);
    });
}

// Initialize the map when page loads
initMap();

// Switch to team view
function showTeamView(team) {
    currentTeam = team;
    document.getElementById("map-view").classList.remove("active");
    document.getElementById("team-view").classList.add("active");
    
    document.getElementById("team-name").textContent = team.name;
    
    const stats = teamStats[team.teamID];
    let infoText = `${team.city}, ${team.state}`;
    if (stats) {
        infoText += ` • ${stats.wins}-${stats.losses}`;
        if (stats.ties > 0) {
            infoText += `-${stats.ties}`;
        }
    }
    document.getElementById("team-info").textContent = infoText;

    // Generate placeholder charts
    generateChart1();
    generateChart2();
    generateChart3();
    generateChart4();
}

// Switch back to map view
function showMapView() {
    document.getElementById("team-view").classList.remove("active");
    document.getElementById("map-view").classList.add("active");
}

// Placeholder chart functions - replace with your actual data
async function generateChart1() {
    if (!currentTeam) return;

    const games = await fetchTeamGames(currentTeam.teamID);
    console.log(`Rendering ${games.length} games for chart`);
    
    if (games.length === 0) {
        d3.select("#chart1").html("<text x='50%' y='50%' text-anchor='middle' font-size='16'>No game data available</text>");
        return;
    }

    const svg = d3.select("#chart1");
    svg.selectAll("*").remove();

    const margin = { top: 40, right: 60, bottom: 50, left: 60 };
    const width = svg.node().clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // Use band scale for even spacing
    const x = d3.scaleBand()
        .domain(games.map((d, i) => i))
        .range([0, width])
        .padding(0.3);

    const maxDiff = d3.max(games, d => Math.abs(d.pointDiff)) || 10;
    const y = d3.scaleLinear()
        .domain([-maxDiff, maxDiff])
        .range([height, 0]);

    // Zero line
    g.append("line")
        .attr("x1", 0)
        .attr("x2", width)
        .attr("y1", y(0))
        .attr("y2", y(0))
        .attr("stroke", "#666")
        .attr("stroke-width", 1.5)
        .attr("stroke-dasharray", "5,5");

    // Bars + opponent logos
    const barGroups = g.selectAll(".bar-group")
        .data(games)
        .enter()
        .append("g")
        .attr("class", "bar-group")
        .attr("transform", (d, i) => `translate(${x(i) + x.bandwidth() / 2},0)`);

    // Bars with green for wins, red for losses
    barGroups.append("rect")
        .attr("class", "bar")
        .attr("x", -12)
        .attr("y", d => d.pointDiff >= 0 ? y(d.pointDiff) : y(0))
        .attr("width", 24)
        .attr("height", d => Math.abs(y(d.pointDiff) - y(0)))
        .attr("fill", d => {
    if (d.pointDiff > 0) return "#22c55e";      // Win  → green
    if (d.pointDiff < 0) return "#ef4444";      // Loss → red
    return "#fbbf24";                           // Tie  → yellow (rare)
})
.style("fill", d => {
    if (d.pointDiff > 0) return "#22c55e";
    if (d.pointDiff < 0) return "#ef4444";
    return "#fbbf24";
})
        .attr("rx", 4);

    // Opponent logos (below for wins, above for losses)
    barGroups.append("image")
        .attr("xlink:href", d => d.opponentLogo)
        .attr("width", 28)
        .attr("height", 28)
        .attr("x", -14)
        .attr("y", d => d.pointDiff >= 0 
            ? y(d.pointDiff) - 23
            : y(d.pointDiff))
        .attr("clip-path", "circle(14px at 14px 14px)")
        .on("error", function(event, d) {
            console.error(`Failed to load logo: ${d.opponentLogo}`);
            d3.select(this).attr("xlink:href", `https://via.placeholder.com/30x30/667eea/ffffff?text=${d.opponentName.substring(0,2)}`);
        });

    // Tooltip on hover
    barGroups.append("title")
        .text(d => `${d.opponentName}\n${Math.abs(d.pointDiff)} point ${d.result}\n${d.date.toLocaleDateString()}\nStatus: ${d.status || 'Final'}`);

    // Month indicators
    const monthFormat = d3.timeFormat("%b");
    
    // Add first month at x=0
    if (games.length > 0) {
        g.append("text")
            .attr("x", 0)
            .attr("y", height + 35)
            .attr("text-anchor", "start")
            .attr("font-size", "12px")
            .attr("fill", "#666")
            .text(monthFormat(games[0].date));
    }
    
    // Add month labels when month changes
    let lastMonth = games[0].date.getMonth();
    
    games.forEach((game, i) => {
        if (i === 0) return; // Skip first game since we already labeled it
        
        const currentMonth = game.date.getMonth();
        if (currentMonth !== lastMonth) {
            // Place month label between games
            const xPos = (x(i - 1) + x.bandwidth() + x(i)) / 2;
            g.append("text")
                .attr("x", xPos)
                .attr("y", height + 35)
                .attr("text-anchor", "middle")
                .attr("font-size", "12px")
                .attr("fill", "#666")
                .text(monthFormat(game.date));
        }
        lastMonth = currentMonth;
    });

    // Y-axis
    g.append("g")
        .attr("class", "axis")
        .call(d3.axisLeft(y).ticks(5));

    
}

function generateChart2() {
    const stats = teamStats[currentTeam?.teamID];
    
    let data;
    if (stats) {
        data = [
            {category: "Wins", value: stats.wins},
            {category: "Losses", value: stats.losses}
        ];
        if (stats.ties > 0) {
            data.push({category: "Ties", value: stats.ties});
        }
    } else {
        data = [
            {category: "Wins", value: 45},
            {category: "Losses", value: 37},
            {category: "Ties", value: 10}
        ];
    }

    const svg = d3.select("#chart2");
    svg.selectAll("*").remove();

    const margin = {top: 20, right: 30, bottom: 40, left: 50};
    const w = svg.node().clientWidth - margin.left - margin.right;
    const h = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
        .domain(data.map(d => d.category))
        .range([0, w])
        .padding(0.3);

    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.value)])
        .range([h, 0]);

    g.selectAll(".bar")
        .data(data)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => x(d.category))
        .attr("y", d => y(d.value))
        .attr("width", x.bandwidth())
        .attr("height", d => h - y(d.value));

    g.append("g")
        .attr("class", "axis")
        .attr("transform", `translate(0,${h})`)
        .call(d3.axisBottom(x));

    g.append("g")
        .attr("class", "axis")
        .call(d3.axisLeft(y));
}

function generateChart3() {
    const data = Array.from({length: 8}, (_, i) => ({
        player: `Player ${i + 1}`,
        value: Math.random() * 100
    }));

    const svg = d3.select("#chart3");
    svg.selectAll("*").remove();

    const margin = {top: 20, right: 30, bottom: 40, left: 50};
    const w = svg.node().clientWidth - margin.left - margin.right;
    const h = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
        .domain(data.map(d => d.player))
        .range([0, w])
        .padding(0.2);

    const y = d3.scaleLinear()
        .domain([0, 100])
        .range([h, 0]);

    g.selectAll(".bar")
        .data(data)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => x(d.player))
        .attr("y", d => y(d.value))
        .attr("width", x.bandwidth())
        .attr("height", d => h - y(d.value));

    g.append("g")
        .attr("class", "axis")
        .attr("transform", `translate(0,${h})`)
        .call(d3.axisBottom(x));

    g.append("g")
        .attr("class", "axis")
        .call(d3.axisLeft(y));
}

function generateChart4() {
    const stats = teamStats[currentTeam?.teamID];
    
    let data;
    if (stats) {
        const totalGames = stats.wins + stats.losses + stats.ties;
        data = [
            {label: "Wins", value: stats.wins},
            {label: "Losses", value: stats.losses}
        ];
        if (stats.ties > 0) {
            data.push({label: "Ties", value: stats.ties});
        }
    } else {
        data = [
            {label: "Wins", value: 45},
            {label: "Losses", value: 37},
            {label: "Ties", value: 10}
        ];
    }

    const svg = d3.select("#chart4");
    svg.selectAll("*").remove();

    const w = svg.node().clientWidth;
    const h = 300;
    const radius = Math.min(w, h) / 2 - 40;

    const g = svg.append("g")
        .attr("transform", `translate(${w / 2},${h / 2})`);

    const color = d3.scaleOrdinal()
        .domain(data.map(d => d.label))
        .range(["#3b82f6", "#ef4444", "#fbbf24"]);

    const pie = d3.pie()
        .value(d => d.value);

    const arc = d3.arc()
        .innerRadius(0)
        .outerRadius(radius);

    const arcs = g.selectAll(".arc")
        .data(pie(data))
        .enter()
        .append("g")
        .attr("class", "arc");

    arcs.append("path")
        .attr("d", arc)
        .attr("fill", d => color(d.data.label))
        .attr("stroke", "white")
        .attr("stroke-width", 2);

    arcs.append("text")
        .attr("transform", d => `translate(${arc.centroid(d)})`)
        .attr("text-anchor", "middle")
        .attr("fill", "white")
        .attr("font-size", "12px")
        .attr("font-weight", "bold")
        .text(d => d.data.label);
}