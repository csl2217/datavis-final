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
        const currentYear = new Date().getFullYear();
        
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
function generateChart1() {
    const data = Array.from({length: 10}, (_, i) => ({
        game: i + 1,
        value: Math.random() * 100 + 50
    }));

    const svg = d3.select("#chart1");
    svg.selectAll("*").remove();

    const margin = {top: 20, right: 30, bottom: 40, left: 50};
    const w = svg.node().clientWidth - margin.left - margin.right;
    const h = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleLinear()
        .domain([1, 10])
        .range([0, w]);

    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.value)])
        .range([h, 0]);

    const line = d3.line()
        .x(d => x(d.game))
        .y(d => y(d.value))
        .curve(d3.curveMonotoneX);

    g.append("path")
        .datum(data)
        .attr("class", "line")
        .attr("d", line);

    g.selectAll(".dot")
        .data(data)
        .enter()
        .append("circle")
        .attr("class", "dot")
        .attr("cx", d => x(d.game))
        .attr("cy", d => y(d.value))
        .attr("r", 4);

    g.append("g")
        .attr("class", "axis")
        .attr("transform", `translate(0,${h})`)
        .call(d3.axisBottom(x).ticks(10));

    g.append("g")
        .attr("class", "axis")
        .call(d3.axisLeft(y));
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