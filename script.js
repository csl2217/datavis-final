// Team data with UFA team IDs mapped
const teamsData = [
    { name: "Atlanta Hustle", city: "Atlanta", state: "GA", lat: 33.7537, lon: -84.3863, div: "South", logo: "logos/atlanta_hustle.png", teamID: "hustle", primaryColor: "#7817cdff", secondaryColor: "#808080ff" },
    { name: "Austin Sol", city: "Austin", state: "TX", lat: 30.3150, lon: -97.8340, div: "South", logo: "logos/austin_sol.png", teamID: "sol", primaryColor: "#3535fbff", secondaryColor: "#eb5516ff" },
    { name: "Boston Glory", city: "Boston", state: "MA", lat: 42.4184, lon: -71.1062, div: "East", logo: "logos/boston_glory.png", teamID: "glory", primaryColor: "#000000ff", secondaryColor: "#d19844ff" },
    { name: "Carolina Flyers", city: "Charlotte", state: "NC", lat: 35.2271, lon: -80.8431, div: "South", logo: "logos/carolina_flyers.png", teamID: "flyers", primaryColor: "#be1919ff", secondaryColor: "#384380ff" },
    { name: "Chicago Union", city: "Chicago", state: "IL", lat: 41.8781, lon: -87.6298, div: "Central", logo: "logos/chicago_union.png", teamID: "union", primaryColor: "#0d02aeff", secondaryColor: "#44d5faff" },
    { name: "Colorado Summit", city: "Denver", state: "CO", lat: 39.7392, lon: -104.9903, div: "West", logo: "logos/colorado_summit.png", teamID: "summit", primaryColor: "#143852ff", secondaryColor: "#90b4c9ff" },
    { name: "DC Breeze", city: "Washington", state: "DC", lat: 38.9072, lon: -77.0369, div: "East", logo: "logos/dc_breeze.png", teamID: "breeze", primaryColor: "#002B5C", secondaryColor: "#bf0521ff" },
    { name: "Detroit Mechanix", city: "Detroit", state: "MI", lat: 42.3314, lon: -83.0458, div: "Central", logo: "logos/detroit_mechanix.png", teamID: "mechanix", primaryColor: "#8d0219ff", secondaryColor: "#323232ff" },
    { name: "Houston Havoc", city: "Houston", state: "TX", lat: 29.7604, lon: -95.3698, div: "South", logo: "logos/houston_havoc.png", teamID: "havoc", primaryColor: "#199a91ff", secondaryColor: "#fcff4bff" },
    { name: "Indianapolis AlleyCats", city: "Indianapolis", state: "IN", lat: 39.7684, lon: -86.1581, div: "Central", logo: "logos/indianapolis_alleycats.png", teamID: "alleycats", primaryColor: "#002D62", secondaryColor: "#FDBB30" },
    { name: "Los Angeles Aviators", city: "Los Angeles", state: "CA", lat: 34.0522, lon: -118.2437, div: "South", logo: "logos/los_angeles_aviators.png", teamID: "aviators", primaryColor: "#a53434ff", secondaryColor: "#96abd6ff" },
    { name: "Madison Radicals", city: "Madison", state: "WI", lat: 43.0731, lon: -89.4012, div: "Central", logo: "logos/madison_radicals.png", teamID: "radicals", primaryColor: "#1e466dff", secondaryColor: "#c2c449ff" },
    { name: "Minnesota Wind Chill", city: "Saint Paul", state: "MN", lat: 44.9537, lon: -93.0900, div: "Central", logo: "logos/minnesota_wind_chill.png", teamID: "windchill", primaryColor: "#5c77a9ff", secondaryColor: "#063152ff" },
    { name: "Montreal Royal", city: "Montreal", state: "QC", lat: 45.5017, lon: -73.5673, div: "East", logo: "logos/montreal_royal.png", teamID: "royal", primaryColor: "#302e74ff", secondaryColor: "#ea7100ff" },
    { name: "New York Empire", city: "New York City", state: "NY", lat: 40.7128, lon: -74.0060, div: "East", logo: "logos/new_york_empire.png", teamID: "empire", primaryColor: "#4dcb2aff", secondaryColor: "#4d4d4dff" },
    { name: "Oakland Spiders", city: "Oakland", state: "CA", lat: 37.8044, lon: -122.2711, div: "West", logo: "logos/oakland_spiders.png", teamID: "spiders", primaryColor: "#fec300ff", secondaryColor: "#000000ff" },
    { name: "Oregon Steel", city: "Portland", state: "OR", lat: 45.5051, lon: -122.6750, div: "West", logo: "logos/oregon_steel.png", teamID: "steel", primaryColor: "#024e74ff", secondaryColor: "#a4035bff" },
    { name: "Philadelphia Phoenix", city: "Philadelphia", state: "PA", lat: 39.9526, lon: -75.1652, div: "East", logo: "logos/philadelphia_phoenix.png", teamID: "phoenix", primaryColor: "#b80c00ff", secondaryColor: "#ffba24ff" },
    { name: "Pittsburgh Thunderbirds", city: "Pittsburgh", state: "PA", lat: 40.4406, lon: -79.9959, div: "Central", logo: "logos/pittsburgh_thunderbirds.png", teamID: "thunderbirds", primaryColor: "#ffc516ff", secondaryColor: "#4a4a4aff" },
    { name: "Salt Lake Shred", city: "Salt Lake City", state: "UT", lat: 40.7608, lon: -111.8910, div: "West", logo: "logos/salt_lake_shred.png", teamID: "shred", primaryColor: "#003cadff", secondaryColor: "#FFC72C" },
    { name: "San Diego Growlers", city: "San Diego", state: "CA", lat: 32.7157, lon: -117.1611, div: "South", logo: "logos/san_diego_growlers.png", teamID: "growlers", primaryColor: "#e62626ff", secondaryColor: "#000000ff" },
    { name: "Seattle Cascades", city: "Seattle", state: "WA", lat: 47.6062, lon: -122.3321, div: "West", logo: "logos/seattle_cascades.png", teamID: "cascades", primaryColor: "#0C2340", secondaryColor: "#1879baff" },
    { name: "Toronto Rush", city: "Toronto", state: "ON", lat: 43.6532, lon: -79.3832, div: "East", logo: "logos/toronto_rush.png", teamID: "rush", primaryColor: "#cf133cff", secondaryColor: "#000000" },
    { name: "Vegas Bighorns", city: "Las Vegas", state: "NV", lat: 36.1699, lon: -115.1398, div: "West", logo: "logos/vegas_bighorns.png", teamID: "bighorns", primaryColor: "#a7572fff", secondaryColor: "#000000" }
];

let currentTeam = null;
let teamStats = {};
let teamGameData = {};
let teamRosterData = {};

function getTeamName(teamID) {
    const team = teamsData.find(t => t.teamID === teamID);
    return team ? team.name : "Unknown";
}

async function fetchRosterData(teamID) {
    try {
        const currentYear = 2025;
        
        // Fetch players for current year only
        const playersResponse = await fetch(`https://www.backend.ufastats.com/api/v1/players?years=${currentYear}&teamIDs=${teamID}`);
        const playersData = await playersResponse.json();
        
        // Also fetch historical data to count total years
        const allYearsResponse = await fetch(`https://www.backend.ufastats.com/api/v1/players?years=all&teamIDs=${teamID}`);
        const allYearsData = await allYearsResponse.json();
        
        const roster = [];
        
        if (playersData && playersData.data) {
            playersData.data.forEach(player => {
                // Find this player in the all-years data to count total years
                const playerHistory = allYearsData.data.find(p => p.playerID === player.playerID);
                
                let yearsOnTeam = 1; // Default to 1 year
                let allYears = [currentYear];
                
                if (playerHistory) {
                    const yearsPlayed = playerHistory.teams
                        .filter(t => t.teamID === teamID)
                        .map(t => t.year);
                    
                    allYears = [...new Set(yearsPlayed)].sort((a, b) => a - b);
                    yearsOnTeam = allYears.length;
                }
                
                roster.push({
                    playerID: player.playerID,
                    name: `${player.firstName} ${player.lastName}`,
                    yearsPlayed: yearsOnTeam,
                    years: allYears,
                    jerseyNumber: player.teams[0]?.jerseyNumber || ''
                });
            });
        }
        
        // Sort by years played (descending), then by name
        roster.sort((a, b) => {
            if (b.yearsPlayed !== a.yearsPlayed) {
                return b.yearsPlayed - a.yearsPlayed;
            }
            return a.name.localeCompare(b.name);
        });
        
        console.log(`Loaded ${roster.length} players for ${teamID} in ${currentYear}`);
        return roster;
    } catch (error) {
        console.error("Error fetching roster data:", error);
        return [];
    }
}
// Fetch team stats from UFA API
async function fetchTeamStats() {
    try {
        const currentYear = 2025;
        const response = await fetch(`https://www.backend.ufastats.com/api/v1/teams?years=${currentYear}`);
        const data = await response.json();
        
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

// Fetch all games for the selected team (for Chart 1)
async function fetchTeamGames(teamID) {
    try {
        const currentYear = 2025;
        const dateRange = `${currentYear}-01-01:${currentYear}-12-31`;
        const url = `https://www.backend.ufastats.com/api/v1/games?teamIDs=${teamID}&date=${encodeURIComponent(dateRange)}`;
        
        console.log(`Fetching games: ${url}`);
        const response = await fetch(url);
        const data = await response.json();
        console.log(`Games API Response:`, data);

        if (!data?.data || data.data.length === 0) {
            console.error("API returned no games");
            return [];
        }

        console.log(`Total games returned: ${data.data.length}`);

        return data.data
            .map(game => {
                const isHome = game.homeTeamID === teamID;
                const oppTeamID = isHome ? game.awayTeamID : game.homeTeamID;
                
                const ourScore = isHome ? game.homeScore : game.awayScore;
                const oppScore = isHome ? game.awayScore : game.homeScore;

                // Skip if status is explicitly "Upcoming"
                if (game.status === "Upcoming") {
                    return null;
                }

                // Find opponent team data
                const opponentData = teamsData.find(t => t.teamID === oppTeamID);
                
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
    } catch (error) {
        console.error("Error fetching team games:", error);
        return [];
    }
}

// Fetch game IDs for goal data (for Chart 3)
async function fetchTeamGameIDs(teamID) {
    try {
        const currentYear = 2025;
        const dateRange = `${currentYear}-01-01:${currentYear}-12-31`;
        const url = `https://www.backend.ufastats.com/api/v1/games?teamIDs=${teamID}&date=${encodeURIComponent(dateRange)}`;
        
        console.log(`Fetching game IDs: ${url}`);
        const response = await fetch(url);
        const data = await response.json();
        
        if (data && data.data) {
            // Filter out upcoming games
            return data.data
                .filter(game => game.status !== "Upcoming")
                .map(game => game.gameID);
        }
        return [];
    } catch (error) {
        console.error("Error fetching team game IDs:", error);
        return [];
    }
}

// Fetch game events and extract goal data (for Chart 3)
async function fetchGoalData(teamID) {
    try {
        const gameIDs = await fetchTeamGameIDs(teamID);
        console.log(`Found ${gameIDs.length} games for ${teamID}`);
        
        const goalConnections = {};
        const playerNames = {};

        const receptionInfo = []
        
        // Fetch player data to map IDs to names
        const currentYear = 2025;
        const playersResponse = await fetch(`https://www.backend.ufastats.com/api/v1/players?years=${currentYear}&teamIDs=${teamID}`);
        const playersData = await playersResponse.json();
        
        if (playersData && playersData.data) {
            playersData.data.forEach(player => {
                playerNames[player.playerID] = `${player.firstName} ${player.lastName}`;
            });
        }
        playerNames["unknown_player"] = "Unknown Player";

        
        // Fetch events for each game
        for (const gameID of gameIDs) {
            const eventsResponse = await fetch(`https://www.backend.ufastats.com/api/v1/gameEvents?gameID=${gameID}`);
            const eventsData = await eventsResponse.json();
            
            if (eventsData && eventsData.data) {
                // Determine if team is home or away
                const gameResponse = await fetch(`https://www.backend.ufastats.com/api/v1/games?gameIDs=${gameID}`);
                const gameData = await gameResponse.json();
                
                if (gameData && gameData.data && gameData.data[0]) {
                    const game = gameData.data[0];

                    const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1);
                    const opponentID = game.homeTeamID === teamID ? game.awayTeamID : game.homeTeamID;
                    const opponentName = capitalize(opponentID);
                    const gameDate = new Date(game.startTimestamp).toLocaleDateString();

                    const isHome = game.homeTeamID === teamID;
                    const events = isHome ? eventsData.data.homeEvents : eventsData.data.awayEvents;
                    
                    // Process goal events (type 19)
                    if (events) {
                        events.forEach(event => {
                            if (event.type === 19 && event.thrower && event.receiver) {
                                function normalizeID(id) {
                                    if (!id || id === "unknown") return "unknown_player";
                                    return id;
                                }
                                const thrower = normalizeID(event.thrower);
                                const receiver = normalizeID(event.receiver);

                                const key = `${thrower}-${receiver}`;
                                goalConnections[key] = (goalConnections[key] || 0) + 1;

                                receptionInfo.push({
                                    x: event.receiverX,
                                    y: event.receiverY,
                                    thrower: event.thrower,
                                    receiver: event.receiver,
                                    throwerName: playerNames[event.thrower] || event.thrower,
                                    receiverName: playerNames[event.receiver] || event.receiver,
                                    opponent: opponentName,   // Now works
                                    date: gameDate            // Now works
                                });
                            }
                        });
                    }
                }
            }
        }
        console.log("Goal event player IDs:", Object.keys(goalConnections));
        console.log("Player list IDs:", Object.keys(playerNames));
        console.log("Player list names:", playerNames);

        console.log(`Loaded ${receptionInfo.length} goals with opponent + date`);
        return { goalConnections, playerNames, receptionInfo };
    } catch (error) {
        console.error("fetchGoalData failed:", error);
        return { goalConnections: {}, playerNames: {}, receptionInfo: [] };
    }
}

// Map dimensions
const width = document.getElementById('map-container').clientWidth;
const height = 700;

// Create SVG for map
const svg = d3.select("#map-container")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

// Create projection
const projection = d3.geoAlbersUsa()
    .translate([width / 2, height / 2])
    .scale(1400);

const path = d3.geoPath().projection(projection);

// Tooltip
const tooltip = d3.select("#tooltip");

// Initialize the map
async function initMap() {
    await fetchTeamStats();
    
    d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json").then(us => {
        const states = topojson.feature(us, us.objects.states);

        svg.append("g")
            .selectAll("path")
            .data(states.features)
            .enter()
            .append("path")
            .attr("class", "state")
            .attr("d", path);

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

initMap();

// Switch to team view
async function showTeamView(team) {
    currentTeam = team;
    document.getElementById("map-view").classList.remove("active");
    document.getElementById("team-view").classList.add("active");

    // Apply team colors
    applyTeamColors(team.primaryColor, team.secondaryColor);
    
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

    // Fetch goal data for Chart 3
    const goalData = await fetchGoalData(team.teamID);
    teamGameData[team.teamID] = goalData;

    // Fetch roster data for Chart 4
    const rosterData = await fetchRosterData(team.teamID);
    teamRosterData[team.teamID] = rosterData;

    // Generate all charts
    generateChart1();
    generateChart2();
    generateChart3();
    generateChart4();
}

// Apply team colors dynamically
function applyTeamColors(primaryColor, secondaryColor) {
    // Update team header background
    const teamHeader = document.querySelector('.team-header');
    if (teamHeader) {
        teamHeader.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`;
    }

    // Set Sankey CSS variables
    document.documentElement.style.setProperty('--primaryColor', primaryColor);
    document.documentElement.style.setProperty('--secondaryColor', secondaryColor);
    
    // Store colors globally for chart use
    window.currentTeamColors = {
        primary: primaryColor,
        secondary: secondaryColor
    };
}

// REPLACE your existing showMapView() function with this:
function showMapView() {
    document.getElementById("team-view").classList.remove("active");
    document.getElementById("video-view").classList.remove("active");
    document.getElementById("compare-view").classList.remove("active");
    document.getElementById("map-view").classList.add("active");
}

// ADD this new function (after showMapView):
function showVideoView() {
    document.getElementById("map-view").classList.remove("active");
    document.getElementById("team-view").classList.remove("active");
    document.getElementById("compare-view").classList.remove("active");
    document.getElementById("video-view").classList.add("active");
}

// ADD this new function:
function showCompareView() {
    document.getElementById("map-view").classList.remove("active");
    document.getElementById("team-view").classList.remove("active");
    document.getElementById("video-view").classList.remove("active");
    document.getElementById("compare-view").classList.add("active");
    populateTeamSelectors();
}

// ADD this new function:
function populateTeamSelectors() {
    const select1 = document.getElementById("team1-select");
    const select2 = document.getElementById("team2-select");
    
    select1.innerHTML = '<option value="">Select a team...</option>';
    select2.innerHTML = '<option value="">Select a team...</option>';
    
    const sortedTeams = [...teamsData].sort((a, b) => a.name.localeCompare(b.name));
    
    sortedTeams.forEach(team => {
        const option1 = document.createElement("option");
        option1.value = team.teamID;
        option1.textContent = team.name;
        select1.appendChild(option1);
        
        const option2 = document.createElement("option");
        option2.value = team.teamID;
        option2.textContent = team.name;
        select2.appendChild(option2);
    });
}

// ADD this new function (this is the complete updateComparison function):
async function updateComparison() {
    const team1ID = document.getElementById("team1-select").value;
    const team2ID = document.getElementById("team2-select").value;
    const content = document.getElementById("comparison-content");
    
    if (!team1ID || !team2ID) {
        content.innerHTML = '<p class="comparison-prompt">Please select two teams to compare</p>';
        return;
    }
    
    if (team1ID === team2ID) {
        content.innerHTML = '<p class="comparison-prompt">Please select two different teams</p>';
        return;
    }
    
    content.innerHTML = '<p class="comparison-prompt">Loading comparison data...</p>';
    
    const team1 = teamsData.find(t => t.teamID === team1ID);
    const team2 = teamsData.find(t => t.teamID === team2ID);
    
    const team1Games = await fetchTeamGames(team1ID);
    const team2Games = await fetchTeamGames(team2ID);
    
    const team1Stats = teamStats[team1ID] || {};
    const team2Stats = teamStats[team2ID] || {};
    
    const team1Goals = await fetchGoalData(team1ID);
    const team2Goals = await fetchGoalData(team2ID);
    
    const team1TotalGoals = team1Goals.receptionInfo?.length || 0;
    const team2TotalGoals = team2Goals.receptionInfo?.length || 0;
    
    const team1AvgPointDiff = team1Games.length > 0 ? 
        (team1Games.reduce((sum, g) => sum + g.pointDiff, 0) / team1Games.length).toFixed(1) : 0;
    const team2AvgPointDiff = team2Games.length > 0 ? 
        (team2Games.reduce((sum, g) => sum + g.pointDiff, 0) / team2Games.length).toFixed(1) : 0;
    
    content.innerHTML = `
        <div class="comparison-grid">
            <div class="team-comparison-card" style="border-top: 4px solid ${team1.primaryColor}">
                <div class="team-comparison-header">
                    <img src="${team1.logo}" alt="${team1.name}" class="comparison-logo">
                    <h3>${team1.name}</h3>
                    <p class="team-location">${team1.city}, ${team1.state}</p>
                </div>
                <div class="stats-list">
                    <div class="stat-row">
                        <span class="stat-label">Record</span>
                        <span class="stat-value">${team1Stats.wins || 0}-${team1Stats.losses || 0}${team1Stats.ties > 0 ? `-${team1Stats.ties}` : ''}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Division Standing</span>
                        <span class="stat-value">#${team1Stats.standing || 'N/A'} in ${team1Stats.division || team1.div}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Games Played</span>
                        <span class="stat-value">${team1Games.length}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Avg Point Differential</span>
                        <span class="stat-value ${team1AvgPointDiff > 0 ? 'positive' : team1AvgPointDiff < 0 ? 'negative' : ''}">${team1AvgPointDiff > 0 ? '+' : ''}${team1AvgPointDiff}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Total Goals Scored</span>
                        <span class="stat-value">${team1TotalGoals}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Win Percentage</span>
                        <span class="stat-value">${team1Stats.wins ? ((team1Stats.wins / (team1Stats.wins + team1Stats.losses)) * 100).toFixed(1) : 0}%</span>
                    </div>
                </div>
            </div>
            
            <div class="team-comparison-card" style="border-top: 4px solid ${team2.primaryColor}">
                <div class="team-comparison-header">
                    <img src="${team2.logo}" alt="${team2.name}" class="comparison-logo">
                    <h3>${team2.name}</h3>
                    <p class="team-location">${team2.city}, ${team2.state}</p>
                </div>
                <div class="stats-list">
                    <div class="stat-row">
                        <span class="stat-label">Record</span>
                        <span class="stat-value">${team2Stats.wins || 0}-${team2Stats.losses || 0}${team2Stats.ties > 0 ? `-${team2Stats.ties}` : ''}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Division Standing</span>
                        <span class="stat-value">#${team2Stats.standing || 'N/A'} in ${team2Stats.division || team2.div}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Games Played</span>
                        <span class="stat-value">${team2Games.length}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Avg Point Differential</span>
                        <span class="stat-value ${team2AvgPointDiff > 0 ? 'positive' : team2AvgPointDiff < 0 ? 'negative' : ''}">${team2AvgPointDiff > 0 ? '+' : ''}${team2AvgPointDiff}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Total Goals Scored</span>
                        <span class="stat-value">${team2TotalGoals}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Win Percentage</span>
                        <span class="stat-value">${team2Stats.wins ? ((team2Stats.wins / (team2Stats.wins + team2Stats.losses)) * 100).toFixed(1) : 0}%</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="comparison-charts-section">
            <h3 class="charts-section-title">Performance Comparison</h3>
            
            <div class="comparison-charts-grid">
                <div class="comparison-chart-container">
                    <div class="comparison-chart-title">${team1.name} - Point Differential</div>
                    <svg class="comparison-chart" id="compare-chart1-team1"></svg>
                </div>
                <div class="comparison-chart-container">
                    <div class="comparison-chart-title">${team2.name} - Point Differential</div>
                    <svg class="comparison-chart" id="compare-chart1-team2"></svg>
                </div>
            </div>
            
            <div class="comparison-charts-grid">
                <div class="comparison-chart-container">
                    <div class="comparison-chart-title">${team1.name} - Endzone Shot Chart</div>
                    <svg class="comparison-chart" id="compare-chart2-team1"></svg>
                </div>
                <div class="comparison-chart-container">
                    <div class="comparison-chart-title">${team2.name} - Endzone Shot Chart</div>
                    <svg class="comparison-chart" id="compare-chart2-team2"></svg>
                </div>
            </div>
        </div>
    `;
    
    // Generate comparison charts
    generateComparisonChart1(team1, team1Games, 'compare-chart1-team1');
    generateComparisonChart1(team2, team2Games, 'compare-chart1-team2');
    generateComparisonChart2(team1, team1Goals, 'compare-chart2-team1');
    generateComparisonChart2(team2, team2Goals, 'compare-chart2-team2');
}

// Generate Chart 1 for comparison view
function generateComparisonChart1(team, games, chartId) {
    const svg = d3.select(`#${chartId}`);
    svg.selectAll("*").remove();
    
    if (games.length === 0) {
        svg.append("text")
            .attr("x", "50%")
            .attr("y", "50%")
            .attr("text-anchor", "middle")
            .attr("font-size", "16px")
            .attr("fill", "#666")
            .text("No game data available");
        return;
    }

    const margin = { top: 40, right: 60, bottom: 50, left: 60 };
    const width = svg.node().clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
        .domain(games.map((d, i) => i))
        .range([0, width])
        .padding(0.3);

    const maxDiff = d3.max(games, d => Math.abs(d.pointDiff)) || 10;
    const y = d3.scaleLinear()
        .domain([-maxDiff, maxDiff])
        .range([height, 0]);

    g.append("line")
        .attr("x1", 0)
        .attr("x2", width)
        .attr("y1", y(0))
        .attr("y2", y(0))
        .attr("stroke", "#666")
        .attr("stroke-width", 1.5)
        .attr("stroke-dasharray", "5,5");

    const barGroups = g.selectAll(".bar-group")
        .data(games)
        .enter()
        .append("g")
        .attr("class", "bar-group")
        .attr("transform", (d, i) => `translate(${x(i) + x.bandwidth() / 2},0)`);

    barGroups.append("rect")
        .attr("class", "bar")
        .attr("x", -12)
        .attr("y", d => d.pointDiff >= 0 ? y(d.pointDiff) : y(0))
        .attr("width", 24)
        .attr("height", d => Math.abs(y(d.pointDiff) - y(0)))
        .style("fill", d => {
            if (d.pointDiff > 0) return "#22c55e";
            if (d.pointDiff < 0) return "#ef4444";
            return "#fbbf24";
        })
        .attr("rx", 4);

    barGroups.append("image")
        .attr("xlink:href", d => d.opponentLogo)
        .attr("width", 28)
        .attr("height", 28)
        .attr("x", -14)
        .attr("y", d => d.pointDiff >= 0 ? y(d.pointDiff) - 28 : y(d.pointDiff))
        .attr("clip-path", "circle(14px at 14px 14px)")
        .on("error", function(event, d) {
            d3.select(this).attr("xlink:href", `https://via.placeholder.com/30x30/667eea/ffffff?text=${d.opponentName.substring(0,2)}`);
        });

    barGroups.append("title")
        .text(d => `${d.opponentName}\n${Math.abs(d.pointDiff)} point ${d.result}\n${d.date.toLocaleDateString()}`);

    const monthFormat = d3.timeFormat("%b");
    
    if (games.length > 0) {
        g.append("text")
            .attr("x", 0)
            .attr("y", height + 35)
            .attr("text-anchor", "start")
            .attr("font-size", "12px")
            .attr("fill", "#666")
            .text(monthFormat(games[0].date));
    }
    
    let lastMonth = games[0].date.getMonth();
    
    games.forEach((game, i) => {
        if (i === 0) return;
        
        const currentMonth = game.date.getMonth();
        if (currentMonth !== lastMonth) {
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

    g.append("g")
        .attr("class", "axis")
        .call(d3.axisLeft(y).ticks(5));
}

// Generate Chart 2 for comparison view
function generateComparisonChart2(team, goalData, chartId) {
    const svg = d3.select(`#${chartId}`);
    svg.selectAll("*").remove();

    if (!goalData?.receptionInfo || goalData.receptionInfo.length === 0) {
        svg.append("text")
            .attr("x", "50%").attr("y", "50%")
            .attr("text-anchor", "middle")
            .attr("fill", "#666")
            .attr("font-size", "18px")
            .text("No goal location data");
        return;
    }

    const { receptionInfo, playerNames } = goalData;

    const goals = receptionInfo.map(g => ({
        x: g.x,
        y: g.y,
        thrower: playerNames[g.thrower] || g.thrower,
        receiver: playerNames[g.receiver] || g.receiver,
        opponent: g.opponent,
        date: g.date
    }));

    const margin = { top: 40, right: 40, bottom: 50, left: 60 };
    const width = svg.node().clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const xScale = d3.scaleLinear().domain([-27, 27]).range([0, width]);
    const yScale = d3.scaleLinear().domain([100, 120]).range([height, 0]);

    g.append("rect")
        .attr("width", width).attr("height", height)
        .attr("fill", "#ecfdf5")
        .attr("stroke", "#166534")
        .attr("stroke-width", 4);

    g.append("line")
        .attr("x1", 0).attr("y1", yScale(100))
        .attr("x2", width).attr("y2", yScale(100))
        .attr("stroke", "#dc2626")
        .attr("stroke-width", 6);
    
    g.append("text")
        .attr("x", width / 2).attr("y", yScale(100) - 12)
        .attr("text-anchor", "middle")
        .attr("fill", "#dc2626")
        .attr("font-weight", "bold")
        .attr("font-size", "14px")
        .text("GOAL LINE");

    g.append("line")
        .attr("x1", 0).attr("y1", yScale(120))
        .attr("x2", width).attr("y2", yScale(120))
        .attr("stroke", "#166534")
        .attr("stroke-width", 3)
        .attr("stroke-dasharray", "8,6");

    g.selectAll(".goal-dot")
        .data(goals)
        .enter()
        .append("circle")
        .attr("cx", d => xScale(d.x))
        .attr("cy", d => yScale(d.y))
        .attr("r", 8)
        .attr("fill", "#22c55e")
        .attr("stroke", "#166534")
        .attr("stroke-width", 2.5)
        .attr("opacity", 0.92)
        .style("cursor", "pointer")
        .on("mouseover", function(event, d) {
            d3.select("#tooltip")
                .style("opacity", 1)
                .style("left", (event.pageX + 15) + "px")
                .style("top", (event.pageY - 10) + "px")
                .html(`
                    <strong style="font-size:15px;">${d.thrower} to ${d.receiver}</strong><br>
                    vs ${d.opponent}<br>
                    ${d.date}
                `);
        })
        .on("mouseout", () => d3.select("#tooltip").style("opacity", 0));

    svg.append("text")
        .attr("x", svg.node().clientWidth / 2)
        .attr("y", 26)
        .attr("text-anchor", "middle")
        .attr("font-weight", "700")
        .attr("font-size", "17px")
        .attr("fill", "#166534")
        .text(`${goals.length} Total Goals`);
}

// Chart 1: Performance Over Time
async function generateChart1() {
    if (!currentTeam) return;

    const games = await fetchTeamGames(currentTeam.teamID);
    console.log(`Rendering ${games.length} games for chart`);
    
    const svg = d3.select("#chart1");
    svg.selectAll("*").remove();
    
    if (games.length === 0) {
        svg.append("text")
            .attr("x", "50%")
            .attr("y", "50%")
            .attr("text-anchor", "middle")
            .attr("font-size", "16px")
            .attr("fill", "#666")
            .text("No game data available");
        return;
    }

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

    // Opponent logos
    barGroups.append("image")
        .attr("xlink:href", d => d.opponentLogo)
        .attr("width", 28)
        .attr("height", 28)
        .attr("x", -14)
        .attr("y", d => d.pointDiff >= 0 ? y(d.pointDiff) - 28 : y(d.pointDiff))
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
    
    if (games.length > 0) {
        g.append("text")
            .attr("x", 0)
            .attr("y", height + 35)
            .attr("text-anchor", "start")
            .attr("font-size", "12px")
            .attr("fill", "#666")
            .text(monthFormat(games[0].date));
    }
    
    let lastMonth = games[0].date.getMonth();
    
    games.forEach((game, i) => {
        if (i === 0) return;
        
        const currentMonth = game.date.getMonth();
        if (currentMonth !== lastMonth) {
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

// Chart 2: Season Statistics
async function generateChart2() {
    const svg = d3.select("#chart2");
    svg.selectAll("*").remove();

    const data = await fetchGoalData(currentTeam.teamID);  // ← correct name

    if (!data?.receptionInfo || Object.keys(data.receptionInfo).length === 0) {
        svg.append("text")
            .attr("x", "50%").attr("y", "50%")
            .attr("text-anchor", "middle")
            .attr("fill", "#666")
            .attr("font-size", "18px")
            .text("No goal location data");
        return;
    }

    const { receptionInfo, playerNames } = data;

    const goals = Object.values(receptionInfo).map(g => ({
        x: g.x,
        y: g.y,
        thrower: playerNames[g.thrower] || g.thrower,
        receiver: playerNames[g.receiver] || g.receiver,
        opponent: g.opponent,
        date: g.date
    }));

    const margin = { top: 40, right: 40, bottom: 50, left: 60 };
    const width = svg.node().clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const xScale = d3.scaleLinear().domain([-27, 27]).range([0, width]);
    const yScale = d3.scaleLinear().domain([100, 120]).range([height, 0]);

    // Endzone
    g.append("rect")
        .attr("width", width).attr("height", height)
        .attr("fill", "#ecfdf5")
        .attr("stroke", "#166534")
        .attr("stroke-width", 4);

    // Goal line (y = 100)
    g.append("line")
        .attr("x1", 0).attr("y1", yScale(100))
        .attr("x2", width).attr("y2", yScale(100))
        .attr("stroke", "#dc2626")
        .attr("stroke-width", 6);
    
    g.append("text")
        .attr("x", width / 2).attr("y", yScale(100) - 12)
        .attr("text-anchor", "middle")
        .attr("fill", "#dc2626")
        .attr("font-weight", "bold")
        .attr("font-size", "14px")
        .text("GOAL LINE");

    // Brick line (y = 120)
    g.append("line")
        .attr("x1", 0).attr("y1", yScale(120))
        .attr("x2", width).attr("y2", yScale(120))
        .attr("stroke", "#166534")
        .attr("stroke-width", 3)
        .attr("stroke-dasharray", "8,6");

    // Goal dots
    g.selectAll(".goal-dot")
        .data(goals)
        .enter()
        .append("circle")
        .attr("cx", d => xScale(d.x))
        .attr("cy", d => yScale(d.y))
        .attr("r", 8)
        .attr("fill", "#22c55e")
        .attr("stroke", "#166534")
        .attr("stroke-width", 2.5)
        .attr("opacity", 0.92)
        .style("cursor", "pointer")
        .on("mouseover", function(event, d) {
            d3.select("#tooltip")
                .style("opacity", 1)
                .style("left", (event.pageX + 15) + "px")
                .style("top", (event.pageY - 10) + "px")
                .html(`
                    <strong style="font-size:15px;">${d.thrower} to ${d.receiver}</strong><br>
                    vs ${d.opponent}<br>
                    ${d.date}
                `);
        })
        .on("mouseout", () => d3.select("#tooltip").style("opacity", 0));

    // Title
    svg.append("text")
        .attr("x", svg.node().clientWidth / 2)
        .attr("y", 26)
        .attr("text-anchor", "middle")
        .attr("font-weight", "700")
        .attr("font-size", "17px")
        .attr("fill", "#166534")
        .text(`2025 Goal Receptions • ${goals.length} Total`);
}

// Chart 3: Goal Assists Network (Sankey)
function generateChart3() {
    const svg = d3.select("#chart3");
    svg.selectAll("*").remove();

    const goalData = teamGameData[currentTeam?.teamID];
    
    if (!goalData || Object.keys(goalData.goalConnections).length === 0) {
        svg.append("text")
            .attr("x", svg.node().clientWidth / 2)
            .attr("y", 300)
            .attr("text-anchor", "middle")
            .style("font-size", "16px")
            .style("fill", "#666")
            .text("Loading goal data...");
        return;
    }

    const { goalConnections, playerNames } = goalData;
    
    // Calculate goals thrown and received for each player
    const goalsThrown = {};
    const goalsReceived = {};
    
    Object.keys(playerNames).forEach(id => {
        goalsThrown[id] = 0;
        goalsReceived[id] = 0;
    });
    
    Object.entries(goalConnections).forEach(([key, value]) => {
        const [thrower, receiver] = key.split('-');
        goalsThrown[thrower] = (goalsThrown[thrower] || 0) + value;
        goalsReceived[receiver] = (goalsReceived[receiver] || 0) + value;
    });
    
    // Sort players by goals thrown (for left side)
    const playersByThrown = Object.keys(playerNames).sort((a, b) => {
        return goalsThrown[b] - goalsThrown[a];
    });
    
    // Sort players by goals received (for right side)
    const playersByReceived = Object.keys(playerNames).sort((a, b) => {
        return goalsReceived[b] - goalsReceived[a];
    });
    
    // Build links for Sankey
    const links = [];
    
    Object.entries(goalConnections).forEach(([key, value]) => {
        const [thrower, receiver] = key.split('-');
        links.push({
            source: thrower,
            target: receiver,
            value: value
        });
    });
    
    // Create node list - each player appears twice (left and right)
    const nodes = [];
    const nodeMap = {};
    let idx = 0;
    
       // Only include players with at least one assist OR one goal received
    const activePlayerIds = new Set([
        ...Object.keys(goalsThrown).filter(id => goalsThrown[id] > 0),
        ...Object.keys(goalsReceived).filter(id => goalsReceived[id] > 0)
    ]);

    // Re-sort only active players
    const activePlayersByThrown = playersByThrown.filter(id => goalsThrown[id] > 0);
    const activePlayersByReceived = playersByReceived.filter(id => goalsReceived[id] > 0);



    // Left side: only players with assists (sorted by assists)
    activePlayersByThrown.forEach(id => {
        nodeMap[`${id}-left`] = idx;
        nodes.push({
            id: id,
            name: playerNames[id] || id,
            type: 'thrower',
            side: 'left',
            count: goalsThrown[id]
        });
        idx++;
    });

    // Right side: only players with goals received (sorted by goals received)
    activePlayersByReceived.forEach(id => {
        nodeMap[`${id}-right`] = idx;
        nodes.push({
            id: id,
            name: playerNames[id] || id,
            type: 'receiver',
            side: 'right',
            count: goalsReceived[id]
        });
        idx++;
    });
    
    // Convert links to use indices (left to right only)
    const indexedLinks = links.map(link => ({
        source: nodeMap[`${link.source}-left`],
        target: nodeMap[`${link.target}-right`],
        value: link.value,
        sourceId: link.source,
        targetId: link.target
    }));

    const cleanedLinks = indexedLinks.filter(l =>
        nodes[l.source] !== undefined && nodes[l.target] !== undefined
    );


    indexedLinks.forEach(l => {
        if (!nodes[l.source]) console.log("Missing source node:", l);
        if (!nodes[l.target]) console.log("Missing target node:", l);
    });
    
    const margin = {top: 40, right: 150, bottom: 40, left: 150};
    const w = svg.node().clientWidth - margin.left - margin.right;
    const h = 600 - margin.top - margin.bottom;
    
    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);
    
    // Add title
    svg.append("text")
        .attr("x", svg.node().clientWidth / 2)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .style("font-weight", "600")
        .style("fill", "#666")
        .text("Goal Assists Network - Click a player to filter");
    
    // Create Sankey layout manually
    const nodeWidth = 20;
    const nodePadding = 12;
    
    // Position nodes
    const leftNodes = nodes.filter(n => n.side === 'left');
    const rightNodes = nodes.filter(n => n.side === 'right');
    
    const nodeHeight = Math.max(8, (h - (leftNodes.length - 1) * nodePadding) / leftNodes.length);
    
    leftNodes.forEach((node, i) => {
        node.x0 = 0;
        node.x1 = nodeWidth;
        node.y0 = i * (nodeHeight + nodePadding);
        node.y1 = node.y0 + nodeHeight;
    });
    
    rightNodes.forEach((node, i) => {
        node.x0 = w - nodeWidth;
        node.x1 = w;
        node.y0 = i * (nodeHeight + nodePadding);
        node.y1 = node.y0 + nodeHeight;
    });
    
    // State for filtering
    let selectedPlayer = null;
    let selectedSide = null;
    
    // Draw links
    const linkGroup = g.append("g")
        .attr("fill", "none");
    
    const linkPaths = linkGroup.selectAll("path")
        .data(indexedLinks)
        .enter()
        .append("path")
        .attr("class", "sankey-link")
        .attr("d", link => {
            const source = nodes[link.source];
            const target = nodes[link.target];
            
            const path = d3.path();
            const x0 = source.x1;
            const x1 = target.x0;
            const xi = d3.interpolateNumber(x0, x1);
            const x2 = xi(0.5);
            const y0 = (source.y0 + source.y1) / 2;
            const y1 = (target.y0 + target.y1) / 2;
            
            path.moveTo(x0, y0);
            path.bezierCurveTo(x2, y0, x2, y1, x1, y1);
            
            return path.toString();
        })
        .attr("stroke", "#667eea")
        .attr("stroke-width", d => Math.max(2, d.value * 3))
        .attr("stroke-opacity", 0.4)
        .on("mouseover", function(event, d) {
            d3.select(this)
                .attr("stroke-opacity", 0.7)
                .attr("stroke", "#764ba2");
            
            const source = nodes[d.source];
            const target = nodes[d.target];
            
            tooltip
                .style("opacity", 1)
                .html(`<strong>${source.name}</strong> → <strong>${target.name}</strong><br>${d.value} goal${d.value > 1 ? 's' : ''}`)
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 10) + "px");
        })
        .on("mouseout", function(event, d) {
            if (!selectedPlayer) {
                d3.select(this)
                    .attr("stroke-opacity", 0.4)
                    .attr("stroke", "#667eea");
            } else {
                updateFilter();
            }
            tooltip.style("opacity", 0);
        });
    
    // Draw nodes
    const nodeRects = g.append("g")
        .selectAll("rect")
        .data(nodes)
        .enter()
        .append("rect")
        .attr("class", d => `sankey-node ${d.side}`)
        .attr("x", d => d.x0)
        .attr("y", d => d.y0)
        .attr("height", d => d.y1 - d.y0)
        .attr("width", d => d.x1 - d.x0)
        .attr("fill", d => d.side === 'left' ? "#667eea" : "#764ba2")
        .attr("opacity", 1)
        .style("cursor", "pointer");
    
    // Add labels
    const labels = g.append("g")
        .selectAll("text")
        .data(nodes)
        .enter()
        .append("text")
        .attr("class", "sankey-label")
        .attr("x", d => d.side === 'left' ? d.x0 - 8 : d.x1 + 8)
        .attr("y", d => (d.y0 + d.y1) / 2)
        .attr("dy", "0.35em")
        .attr("text-anchor", d => d.side === 'left' ? "end" : "start")
        .attr("font-size", "13px")
        .attr("font-weight", "500")
        .attr("fill", "#333")
        .style("cursor", "pointer")
        .text(d => `${d.name} (${d.count})`)
        .on("click", function(event, d) {
            if (selectedPlayer === d.id && selectedSide === d.side) {
                // Deselect
                selectedPlayer = null;
                selectedSide = null;
            } else {
                // Select
                selectedPlayer = d.id;
                selectedSide = d.side;
            }
            updateFilter();
        })
        .on("mouseover", function(event, d) {
            if (!selectedPlayer || selectedPlayer !== d.id || selectedSide !== d.side) {
                d3.select(this)
                    .attr("font-weight", "700")
                    .attr("fill", "#667eea");
            }
        })
        .on("mouseout", function(event, d) {
            if (!selectedPlayer || selectedPlayer !== d.id || selectedSide !== d.side) {
                d3.select(this)
                    .attr("font-weight", "500")
                    .attr("fill", "#333");
            }
        });
    
    function updateFilter() {
        if (!selectedPlayer) {
            // Reset all
            linkPaths
                .attr("stroke-opacity", 0.4)
                .attr("stroke", "#667eea");
            nodeRects
                .attr("opacity", 1);
            labels
                .attr("opacity", 1)
                .attr("font-weight", "500")
                .attr("fill", "#333");
        } else {
            // Filter based on selected player and side
            linkPaths.each(function(d) {
                let isRelevant = false;
                if (selectedSide === 'left') {
                    // Show throws from this player
                    isRelevant = d.sourceId === selectedPlayer;
                } else {
                    // Show goals received by this player
                    isRelevant = d.targetId === selectedPlayer;
                }
                
                d3.select(this)
                    .attr("stroke-opacity", isRelevant ? 0.7 : 0.05)
                    .attr("stroke", isRelevant ? "#764ba2" : "#667eea");
            });
            
            // Dim non-relevant nodes
            nodeRects.each(function(d) {
                let isRelevant = false;
                if (selectedSide === 'left') {
                    // Highlight thrower on left, receivers on right
                    if (d.side === 'left') {
                        isRelevant = d.id === selectedPlayer;
                    } else {
                        // Check if this receiver caught from selected thrower
                        isRelevant = indexedLinks.some(link => 
                            link.sourceId === selectedPlayer && link.targetId === d.id
                        );
                    }
                } else {
                    // Highlight receiver on right, throwers on left
                    if (d.side === 'right') {
                        isRelevant = d.id === selectedPlayer;
                    } else {
                        // Check if this thrower threw to selected receiver
                        isRelevant = indexedLinks.some(link => 
                            link.targetId === selectedPlayer && link.sourceId === d.id
                        );
                    }
                }
                
                d3.select(this).attr("opacity", isRelevant ? 1 : 0.2);
            });
            
            // Dim non-relevant labels and highlight selected
            labels.each(function(d) {
                let isRelevant = false;
                if (selectedSide === 'left') {
                    if (d.side === 'left') {
                        isRelevant = d.id === selectedPlayer;
                    } else {
                        isRelevant = indexedLinks.some(link => 
                            link.sourceId === selectedPlayer && link.targetId === d.id
                        );
                    }
                } else {
                    if (d.side === 'right') {
                        isRelevant = d.id === selectedPlayer;
                    } else {
                        isRelevant = indexedLinks.some(link => 
                            link.targetId === selectedPlayer && link.sourceId === d.id
                        );
                    }
                }
                
                const isSelected = d.id === selectedPlayer && d.side === selectedSide;
                
                d3.select(this)
                    .attr("opacity", isRelevant ? 1 : 0.3)
                    .attr("font-weight", isSelected ? "700" : "500")
                    .attr("fill", isSelected ? "#764ba2" : "#333");
            });
        }
    }
}

// Chart 4: Current Year Team Roster with Years of Experience
function generateChart4() {
    const svg = d3.select("#chart4");
    svg.selectAll("*").remove();

    const roster = teamRosterData[currentTeam?.teamID];
    
    if (!roster || roster.length === 0) {
        svg.append("text")
            .attr("x", svg.node().clientWidth / 2)
            .attr("y", 150)
            .attr("text-anchor", "middle")
            .style("font-size", "16px")
            .style("fill", "#666")
            .text("Loading roster data...");
        return;
    }

    const margin = {top: 70, right: 30, bottom: 20, left: 180};
    const w = svg.node().clientWidth - margin.left - margin.right;
    
    // Dynamic height based on roster size
    const barHeight = 25;
    const barPadding = 5;
    const h = roster.length * (barHeight + barPadding);
    
    // Update SVG height
    svg.attr("height", h + margin.top + margin.bottom);

    const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // Title
    svg.append("text")
        .attr("x", svg.node().clientWidth / 2)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .style("font-weight", "600")
        .style("fill", "#666")
        .text(`2025 Team Roster - ${roster.length} Players`);

    // X-axis label at top
    svg.append("text")
        .attr("x", svg.node().clientWidth / 2)
        .attr("y", 45)
        .attr("text-anchor", "middle")
        .style("font-size", "13px")
        .style("font-weight", "500")
        .style("fill", "#333")
        .text(`Years with the ${currentTeam.name}`);

    const x = d3.scaleLinear()
        .domain([0, d3.max(roster, d => d.yearsPlayed)])
        .range([0, w]);

    const y = d3.scaleBand()
        .domain(roster.map(d => d.name))
        .range([0, h])
        .padding(0.2);

    // X-axis at top
    g.append("g")
        .attr("class", "axis")
        .attr("transform", `translate(0,0)`)
        .call(d3.axisTop(x).ticks(Math.min(5, d3.max(roster, d => d.yearsPlayed))));

    // Bars - ONLY THESE USE TEAM COLORS
    g.selectAll(".bar")
        .data(roster)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", 0)
        .attr("y", d => y(d.name))
        .attr("width", d => x(d.yearsPlayed))
        .attr("height", y.bandwidth())
        .attr("fill", window.currentTeamColors?.primary || "#667eea")
        .attr("rx", 3)
        .style("cursor", "pointer")
        .on("mouseover", function(event, d) {
            d3.select(this)
                .attr("fill", window.currentTeamColors?.secondary || "#764ba2");
            
            tooltip
                .style("opacity", 1)
                .html(`<strong>${d.name}</strong>${d.jerseyNumber ? ` #${d.jerseyNumber}` : ''}<br>Years on team: ${d.yearsPlayed}<br>Seasons: ${d.years.join(', ')}`)
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 10) + "px");
        })
        .on("mouseout", function() {
            d3.select(this)
                .attr("fill", window.currentTeamColors?.primary || "#667eea");
            tooltip.style("opacity", 0);
        });

    // Year labels on bars
    g.selectAll(".year-label")
        .data(roster)
        .enter()
        .append("text")
        .attr("x", d => x(d.yearsPlayed) + 5)
        .attr("y", d => y(d.name) + y.bandwidth() / 2)
        .attr("dy", "0.35em")
        .attr("font-size", "12px")
        .attr("font-weight", "600")
        .attr("fill", "#333")
        .text(d => `${d.yearsPlayed} year${d.yearsPlayed > 1 ? 's' : ''}`);

    // Player names (y-axis)
    g.append("g")
        .selectAll("text")
        .data(roster)
        .enter()
        .append("text")
        .attr("x", -10)
        .attr("y", d => y(d.name) + y.bandwidth() / 2)
        .attr("dy", "0.35em")
        .attr("text-anchor", "end")
        .attr("font-size", "12px")
        .attr("font-weight", "500")
        .attr("fill", "#333")
        .text(d => d.jerseyNumber ? `${d.name} #${d.jerseyNumber}` : d.name)
        .style("cursor", "pointer")
        .on("mouseover", function(event, d) {
            d3.select(this)
                .attr("fill", "#667eea")
                .attr("font-weight", "700");
        })
        .on("mouseout", function() {
            d3.select(this)
                .attr("fill", "#333")
                .attr("font-weight", "500");
        });
}