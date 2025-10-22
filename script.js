// Sample team data - replace with your actual dataset
const teamsData = [
    { name: "New York Knights", city: "New York", state: "NY", lat: 40.7128, lon: -74.0060 },
    { name: "Los Angeles Stars", city: "Los Angeles", state: "CA", lat: 34.0522, lon: -118.2437 },
    { name: "Chicago Thunder", city: "Chicago", state: "IL", lat: 41.8781, lon: -87.6298 },
    { name: "Houston Rockets", city: "Houston", state: "TX", lat: 29.7604, lon: -95.3698 },
    { name: "Phoenix Suns", city: "Phoenix", state: "AZ", lat: 33.4484, lon: -112.0740 },
    { name: "Philadelphia Warriors", city: "Philadelphia", state: "PA", lat: 39.9526, lon: -75.1652 },
    { name: "Miami Heat", city: "Miami", state: "FL", lat: 25.7617, lon: -80.1918 },
    { name: "Dallas Mavericks", city: "Dallas", state: "TX", lat: 32.7767, lon: -96.7970 },
    { name: "Boston Celtics", city: "Boston", state: "MA", lat: 42.3601, lon: -71.0589 },
    { name: "Seattle Storm", city: "Seattle", state: "WA", lat: 47.6062, lon: -122.3321 },
    { name: "Denver Nuggets", city: "Denver", state: "CO", lat: 39.7392, lon: -104.9903 },
    { name: "Atlanta Hawks", city: "Atlanta", state: "GA", lat: 33.7490, lon: -84.3880 }
];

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
                .html(`<strong>${d.name}</strong><br>${d.city}, ${d.state}`)
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 10) + "px");
        })
        .on("mouseout", function() {
            tooltip.style("opacity", 0);
        });

    teams.append("circle")
        .attr("class", "team-circle")
        .attr("r", 8);

    teams.append("text")
        .attr("class", "team-label")
        .attr("dy", 20)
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