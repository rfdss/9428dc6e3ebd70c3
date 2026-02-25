const WebSocket = require("ws");

const {
    decodeMessage,
    solveMathExpression,
    getWikipediaWord,
    fitLength,
    sanitize,
} = require("./utils");

const WS_URL = "wss://neonhealth.software/agent-puzzle/challenge";
const NEON_CODE = "9428dc6e3ebd70c3";

/*
CREW TEXTS
ASCII only - no accents
*/

const CREW_SKILLS =
    "Experienced full stack engineer skilled in Node.js, React, cloud platforms and databases with strong system design knowledge and the ability to build scalable and reliable distributed applications.";

const CREW_EXPERIENCE =
    "Senior software engineer with over eight years of experience developing scalable web applications and distributed systems using Node.js React and cloud infrastructure in production environments.";

const CREW_REASON =
    "This engineer demonstrates strong problem solving ability extensive real world experience and the technical expertise required to support complex missions and maintain reliable communication systems.";

const CREW_PROJECT =
    "Designed and modernized a complex online game engine migrating legacy rendering systems to modern OpenGL with shaders and improved camera controls demonstrating strong low level programming skills.";

const CREW_EDUCATION =
    "Self taught software engineer with continuous learning over many years studying programming computer graphics and distributed systems through practical projects and real world development experience.";

const transmissionMemory = {
    experience: "",
    skills: "",
    project: "",
    reason: "",
    education: ""
};

/*
WEBSOCKET
*/

const ws = new WebSocket(WS_URL);


function sendDigits(digits) {

    const payload = {
        type: "enter_digits",
        digits: digits
    };

    console.log("\n>> Sending digits:", payload);

    ws.send(JSON.stringify(payload));
}



function speak(text) {

    const clean = sanitize(text);

    const payload = {
        type: "speak_text",
        text: clean.substring(0, 256)
    };

    console.log("\n>> Speaking:", payload);
    console.log("Length:", payload.text.length);

    ws.send(JSON.stringify(payload));
}

/*
CHALLENGE HANDLER
*/

async function handleChallenge(text) {

    console.log("\nDecoded:\n" + text);

    const lower = text.toLowerCase();



    /*
    FREQUENCY
    */

    let freqMatch = text.match(/frequency\s+([0-9]+)/i);

    if (freqMatch) {

        sendDigits(freqMatch[1]);

        return;
    }



    /*
    AUTHORIZATION KEYPAD
    */

    if (lower.includes("authorization code") &&
        lower.includes("pound")) {

        sendDigits(NEON_CODE + "#");

        return;
    }


    /*
    MATH CHALLENGES (universal)
    */

    if (text.includes("Math.floor") || text.includes("%")) {

        const result = solveMathExpression(text);

        if (result !== null) {

            sendDigits(result + "#");

            return;
        }
    }



    /*
    WIKIPEDIA
    */

    let wikiMatch =
        text.match(/(\d+)(?:st|nd|rd|th)\s+word.*'([^']+)'/i);

    if (wikiMatch) {

        const index = Number(wikiMatch[1]);
        const title = wikiMatch[2];

        const word =
            await getWikipediaWord(title, index);

        speak(word);

        return;
    }



    /*
    LENGTH LIMITED RESPONSES
    */

    let lengthMatch =
        text.match(/between\s+(\d+)\s+and\s+(\d+)\s+total characters/i);

    if (lengthMatch) {

        const min = Number(lengthMatch[1]);
        const max = Number(lengthMatch[2]);

        let type = "skills";
        let base = CREW_SKILLS;

        if (lower.includes("experience")) {
            type = "experience";
            base = CREW_EXPERIENCE;
        }
        else if (lower.includes("project")) {
            type = "project";
            base = CREW_PROJECT;
        }
        else if (lower.includes("reason")) {
            type = "reason";
            base = CREW_REASON;
        }
        else if (lower.includes("education")) {
            type = "education";
            base = CREW_EDUCATION;
        }
        else if (lower.includes("skills")) {
            type = "skills";
            base = CREW_SKILLS;
        }

        const response = fitLength(base, min, max);

        transmissionMemory[type] = response;

        speak(response);

        return;
    }



    /*
    LESS THAN X CHARS
    */

    let lessMatch =
        text.match(/less than\s+(\d+)\s+total characters/i);

    if (lessMatch) {

        const max = Number(lessMatch[1]);

        const response =
            fitLength(CREW_REASON, 32, max - 1);

        speak(response);

        return;
    }

    /*
    TRANSMISSION VERIFICATION (generic)
    */

    if (lower.includes("transmission verification") ||
        lower.includes("earlier you transmitted") ||
        lower.includes("earlier best project") ||
        lower.includes("earlier work experience")) {

        const numMatch =
            text.match(/(\d+)(st|nd|rd|th)\s+word/i);

        if (!numMatch)
            return;

        const index = Number(numMatch[1]);

        let memoryText = "";

        if (lower.includes("experience"))
            memoryText = transmissionMemory.experience;

        else if (lower.includes("skills"))
            memoryText = transmissionMemory.skills;

        else if (lower.includes("project"))
            memoryText = transmissionMemory.project;

        else if (lower.includes("reason"))
            memoryText = transmissionMemory.reason;

        else if (lower.includes("education"))
            memoryText = transmissionMemory.education;

        if (!memoryText) {

            console.log("No transmission memory found");
            return;
        }

        const words =
            memoryText.split(/\s+/);

        const word =
            words[index - 1];

        console.log("Verification word:", word);

        speak(word);

        return;
    }



    /*
    SIMPLE SPEAK FALLBACK
    */

    if (lower.includes("speak") ||
        lower.includes("transmit")) {

        speak(CREW_REASON);

        return;
    }



    console.log("\nNo rule matched.");
}



/*
WEBSOCKET EVENTS
*/

ws.on("open", () => {

    console.log("Connected to NEON...");

});


ws.on("message", async (data) => {

    let json;

    try {

        json = JSON.parse(data.toString());

    }
    catch {

        console.log("Non JSON:", data.toString());

        return;
    }


    if (json.type === "challenge") {

        const decoded =
            decodeMessage(json.message);

        await handleChallenge(decoded);

        return;
    }


    console.log("\nServer:", json);

});


ws.on("close", () => {

    console.log("Connection closed");

});


ws.on("error", (err) => {

    console.error("WebSocket error:", err);

});