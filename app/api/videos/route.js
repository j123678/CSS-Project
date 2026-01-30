/*  
 * Name: Kam Wei Hong   
 * Student ID: S10267265D  
 * Implemented: Full development of the page, including layout, design, and functionality.  
 */
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const channelId = searchParams.get("channelId");

    if (!channelId) {
        return new Response(JSON.stringify({ error: "Missing channelId" }), { status: 400 });
    }

    const apiKey = "AIzaSyBfT3dIACnFIgUmqg3OY-Uofo8tB2PhESw"; // api key here
    const maxResults = 12;
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=${maxResults}&order=date&type=video&key=${apiKey}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`YouTube API error: ${response.statusText}`);
        }
        const data = await response.json();
        return new Response(JSON.stringify(data), { status: 200 });
    } catch (error) {
        console.error("Failed to fetch YouTube videos:", error);
        return new Response(JSON.stringify({ error: "Failed to fetch videos" }), { status: 500 });
    }
}
