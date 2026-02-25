function decodeMessage(messageArray) {

    return messageArray
        .sort((a, b) => a.timestamp - b.timestamp)
        .map(m => m.word)
        .join(" ");
}


function sanitize(text) {

    return text
        .replace(/[^\x20-\x7E]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}



function fitLength(text, min, max) {

    let result = sanitize(text);

    while (result.length < min) {

        result += " Reliable and mission ready engineer.";

    }

    if (result.length > max) {

        result = result.substring(0, max);

    }

    return result;
}


function solveMathExpression(text) {

    const match = text.match(/:\s*(.*)$/);

    if (!match) return null;

    let expression = match[1]
        .replace(/[^0-9+\-*/%.() Mathfloor]/g, "")
        .trim();

    try {

        const result = eval(expression);

        return Math.floor(result);

    }
    catch (e) {

        console.log("Math error:", e);

        return null;
    }
}


async function getWikipediaWord(title, index) {

    const url =
        `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`;

    const response = await fetch(url);

    const json = await response.json();

    const words = json.extract
        .replace(/[^\w\s-]/g, "")
        .split(/\s+/);

    return words[index - 1];
}

module.exports = {
    decodeMessage,
    sanitize,
    fitLength,
    solveMathExpression,
    getWikipediaWord
};