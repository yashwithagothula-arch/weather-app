const http = require("http");
const fs = require("fs");

const API_KEY = "505bbcf46fec2ec600b4ac1a4586e887"; // 🔑 put your real key here

const server = http.createServer(async (req, res) => {

    if (req.url.startsWith("/weather")) {

        const url = new URL(req.url, `http://${req.headers.host}`);
        const city = url.searchParams.get("city");

        if (!city) {
            res.writeHead(400);
            res.end("City is required");
            return;
        }

        try {
            const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

            const response = await fetch(apiUrl);
            const data = await response.json();

            // 🔥 Check API error
            if (data.cod !== 200) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "City not found" }));
                return;
            }

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(data));

        } catch (err) {
            console.log(err);
            res.writeHead(500);
            res.end("Server error");
        }

    } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(fs.readFileSync("index.html"));
    }
});

server.listen(4000, () => {
    console.log("✅ Server running at http://localhost:3000");
});