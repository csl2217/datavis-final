// Sample team data - replace with your actual dataset
const teamsData =[
  { name: "Atlanta Hustle",       city: "Atlanta",        state: "GA", lat: 33.7537,  lon: -84.3863,  div: "South", logo: "logos/atlanta_hustle.png" },
  { name: "Austin Sol",           city: "Austin",         state: "TX", lat: 30.3150,  lon: -97.8340,  div: "South", logo: "logos/austin_sol.png" },
  { name: "Boston Glory",         city: "Boston",         state: "MA", lat: 42.4184,  lon: -71.1062,  div: "East" , logo: "logos/boston_glory.png" },
  { name: "Carolina Flyers",      city: "Charlotte",      state: "NC", lat: 35.2271,  lon: -80.8431,  div: "South", logo: "logos/carolina_flyers.png" },
  { name: "Chicago Union",        city: "Chicago",        state: "IL", lat: 41.8781,  lon: -87.6298,  div: "Central" ,  logo: "logos/chicago_union.png" },
  { name: "Colorado Summit",      city: "Denver",         state: "CO", lat: 39.7392,  lon: -104.9903, div: "West",  logo: "logos/colorado_summit.png" },
  { name: "DC Breeze",            city: "Washington",     state: "DC", lat: 38.9072,  lon: -77.0369,  div: "East", logo: "logos/dc_breeze.png" },
  { name: "Detroit Mechanix",     city: "Detroit",        state: "MI", lat: 42.3314,  lon: -83.0458,  div: "Central", logo: "logos/detroit_mechanix.png" },
  { name: "Houston Havoc",        city: "Houston",        state: "TX", lat: 29.7604,  lon: -95.3698,  div: "South", logo: "logos/houston_havoc.png" },
  { name: "Indianapolis AlleyCats",city:"Indianapolis",    state: "IN", lat: 39.7684,  lon: -86.1581,  div: "Central",  logo: "logos/indianapolis_alleycats.png" },
  { name: "Los Angeles Aviators", city: "Los Angeles",   state: "CA", lat: 34.0522,  lon: -118.2437, div: "South" , logo: "logos/los_angeles_aviators.png" },
  { name: "Madison Radicals",     city: "Madison",        state: "WI", lat: 43.0731,  lon: -89.4012,  div: "Central",   logo: "logos/madison_radicals.png" },
  { name: "Minnesota Wind Chill", city: "Saint Paul",     state: "MN", lat: 44.9537,  lon: -93.0900,  div: "Central",logo: "logos/minnesota_wind_chill.png" },
  { name: "Montreal Royal",       city: "Montreal",       state: "QC", lat: 45.5017,  lon: -73.5673,  div: "East", logo: "logos/montreal_royal.png" },
  { name: "New York Empire",      city: "New York City",  state: "NY", lat: 40.7128,  lon: -74.0060,  div: "East", logo: "logos/new_york_empire.png" },
  { name: "Oakland Spiders",      city: "Oakland",        state: "CA", lat: 37.8044,  lon: -122.2711,div: "West" , logo: "logos/oakland_spiders.png" },
  { name: "Oregon Steel",         city: "Portland",       state: "OR", lat: 45.5051,  lon: -122.6750,div: "West" , logo: "logos/oregon_steel.png" },
  { name: "Philadelphia Phoenix", city: "Philadelphia",    state: "PA", lat: 39.9526,  lon: -75.1652, div: "East", logo: "logos/philadelphia_phoenix.png" },
  { name: "Pittsburgh Thunderbirds",city:"Pittsburgh",     state:"PA", lat: 40.4406,  lon: -79.9959, div: "Central" , logo: "logos/pittsburgh_thunderbirds.png" },
  { name: "Salt Lake Shred",      city: "Salt Lake City", state: "UT", lat: 40.7608,  lon: -111.8910,div: "West", logo: "logos/salt_lake_shred.png" },
  { name: "San Diego Growlers",   city: "San Diego",      state: "CA", lat: 32.7157,  lon: -117.1611,div: "South", logo: "logos/san_diego_growlers.png" },
  { name: "Seattle Cascades",     city: "Seattle",        state: "WA", lat: 47.6062,  lon: -122.3321,div: "West", logo: "logos/seattle_cascades.png" },
  { name: "Toronto Rush",         city: "Toronto",        state: "ON", lat: 43.6532,  lon: -79.3832, div: "East" , logo: "logos/toronto_rush.png" },
  { name: "Vegas Bighorns",       city: "Las Vegas",      state: "NV", lat: 36.1699,  lon: -115.1398,div: "West", logo: "logos/vegas_bighorns.png" }
]
;

d3.csv('data/all_games_1024.csv')
let currentTeam = null;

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

// Load US map data and draw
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
            tooltip
                .style("opacity", 1)
                .html(`<strong>${d.name}</strong><br>${d.city}, ${d.state}<br><strong>Win Loss</strong><br>(Placeholder Data)`)
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 10) + "px");
        })
        .on("mouseout", function() {
            tooltip.style("opacity", 0);
        });

    
teams.append("image")
    .attr("xlink:href", d => d.logo)
    .attr("x", -12.5)   // center logo horizontally (half of width)
    .attr("y", -12.5)   // center logo vertically (half of height)
    .attr("width", 25)
    .attr("height", 25)
    .attr("clip-path", "circle(12.5px at 12.5px 12.5px)");

// Add city name centered and offset below logo
teams.append("text")
    .attr("class", "team-label")
    .attr("text-anchor", "middle")  // centers text under logo
    .attr("dy",18)            // 25px logo height + 14px offset below
    .text(d => d.city);
});

// Switch to team view
function showTeamView(team) {
    currentTeam = team;
    document.getElementById("map-view").classList.remove("active");
    document.getElementById("team-view").classList.add("active");
    
    document.getElementById("team-name").textContent = team.name;
    document.getElementById("team-info").textContent = `${team.city}, ${team.state}`;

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
    const data = [
        {category: "Wins", value: 45},
        {category: "Losses", value: 37},
        {category: "Draws", value: 10}
    ];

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
    const data = [
        {label: "Home Wins", value: 25},
        {label: "Away Wins", value: 20},
        {label: "Losses", value: 37}
    ];

    const svg = d3.select("#chart4");
    svg.selectAll("*").remove();

    const w = svg.node().clientWidth;
    const h = 300;
    const radius = Math.min(w, h) / 2 - 40;

    const g = svg.append("g")
        .attr("transform", `translate(${w / 2},${h / 2})`);

    const color = d3.scaleOrdinal()
        .domain(data.map(d => d.label))
        .range(["#667eea", "#764ba2", "#e0e0e0"]);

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