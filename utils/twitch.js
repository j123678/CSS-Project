/* Done By: Student ID: S10267388H 
   Student Name: Joel Tan 
   Implemented: Full development of the page, including layout, design, and functionality. 
*/

// Twitch API Credentials (Replace with environment variables for security)
const CLIENT_ID = "dr7x8eox9rft46yhaas90f6kw4r9n8"; // Unique Client ID for API authentication
const CLIENT_SECRET = "n0cnhi3ge0v6oy9gj2h2pw3uusbodp"; // Secret key for authentication (should be hidden in a .env file)

// Twitch API Endpoints
const TWITCH_TOKEN_URL = "https://id.twitch.tv/oauth2/token"; // URL to get OAuth access token
const TWITCH_GAMES_URL = "https://api.twitch.tv/helix/games"; // URL to fetch game details
const TWITCH_STREAMS_URL = "https://api.twitch.tv/helix/streams"; // URL to get live stream data

/* Step 1: Get an OAuth Access Token from Twitch */
async function getTwitchAccessToken() {
    try {
        // Request OAuth token using Client ID & Secret
        const response = await fetch(`${TWITCH_TOKEN_URL}?client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}&grant_type=client_credentials`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
        });

        const data = await response.json();
        if (!data.access_token) throw new Error("Failed to get access token");

        console.log("✅ Access Token:", data.access_token); // Debugging output
        return data.access_token; // Return the retrieved access token
    } catch (error) {
        console.error("Error getting Twitch access token:", error);
        return null; // Return null if token retrieval fails
    }
}

/* Step 2: Fetch Game IDs from Twitch using game names */
async function getGameIds(gameNames, accessToken) {
    try {
        const gameIds = []; // Array to store retrieved game IDs
        for (const gameName of gameNames) {
            // API request to get game ID by name
            const response = await fetch(`${TWITCH_GAMES_URL}?name=${encodeURIComponent(gameName)}`, {
                method: "GET",
                headers: {
                    "Client-ID": CLIENT_ID,
                    "Authorization": `Bearer ${accessToken}`,
                },
            });

            const data = await response.json();
            if (data.data.length > 0) {
                gameIds.push(data.data[0].id); // Store the first game's ID found
            }
        }
        console.log("✅ Game IDs:", gameIds); // Debugging output
        return gameIds; // Return array of game IDs
    } catch (error) {
        console.error("Error fetching game IDs:", error);
        return []; // Return empty array if request fails
    }
}

/* Step 3: Fetch Live Streams based on Game IDs */
async function fetchStreamsFromTwitch(gameIds, accessToken) {
    try {
        if (gameIds.length === 0) return []; // Return empty array if no game IDs are found

        // Format the query parameters with game IDs
        const queryParams = gameIds.map(id => `game_id=${id}`).join("&");
        const response = await fetch(`${TWITCH_STREAMS_URL}?${queryParams}&first=52`, { // Fetch first 52 live streams
            method: "GET",
            headers: {
                "Client-ID": CLIENT_ID,
                "Authorization": `Bearer ${accessToken}`,
            },
        });

        const data = await response.json();
        console.log("✅ Streams Data:", data.data); // Debugging output
        return data.data; // Return array of live streams
    } catch (error) {
        console.error("Error fetching live streams:", error);
        return []; // Return empty array if request fails
    }
}

/* Step 4: Main function to get live streams (called from Streams page) */
export async function getLiveStreams(gameNames) {
    try {
        // Get OAuth access token from Twitch API
        const accessToken = await getTwitchAccessToken();
        if (!accessToken) return []; // Return empty array if token retrieval fails

        // Retrieve game IDs for the specified game names
        const gameIds = await getGameIds(gameNames, accessToken);

        // Fetch live streams for the retrieved game IDs
        const streams = await fetchStreamsFromTwitch(gameIds, accessToken);

        return streams; // Return live stream data
    } catch (error) {
        console.error("Error fetching live streams:", error);
        return []; // Return empty array if function fails
    }
}
