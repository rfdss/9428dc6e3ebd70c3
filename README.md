# NEON Agent Puzzle – AI Co-Pilot

AI co-pilot agent built in **Node.js** that connects to the NEON communication server via WebSocket and automatically completes the multi-checkpoint authentication protocol.

The agent reconstructs fragmented transmissions, interprets instructions, and responds with the correct JSON protocol messages.

This project demonstrates:

- Real-time WebSocket communication
- Protocol decoding
- Automated decision logic
- Dynamic math solving
- External API integration
- State memory handling
- Robust parsing logic

---

## Challenge Description

The NEON system requires an AI co-pilot to authenticate a spacecraft by passing a sequence of dynamically generated checkpoints.

Transmissions arrive fragmented and timestamped. The agent must reconstruct messages and respond correctly.

Connection endpoint:
wss://neonhealth.software/agent-puzzle/challenge


---

## Features

### Fragmented Transmission Decoding

Messages arrive as timestamped fragments and are reconstructed in order.


decodeMessage(messageArray)


---

### Automatic Authentication

The agent automatically responds with:

- Frequency responses
- Vessel authorization code
- Crew manifest responses

Example:

```json
{
  "type": "enter_digits",
  "digits": "9428dc6e3ebd70c3#"
}
Crew Manifest AI Responses

The agent generates structured responses based on resume data:

Skills

Work Experience

Education

Best Project

Mission Justification

All responses respect protocol constraints:

ASCII only

Length validation

Maximum 256 characters

Transmission Memory System

The agent stores previously transmitted messages to pass verification checkpoints.

const transmissionMemory = {
    experience: "",
    skills: "",
    project: "",
    reason: "",
    education: ""
};

Example verification challenge:

Speak the 7th word of your earlier work experience transmission.

Math Expression Solver

The agent dynamically evaluates math expressions sent by NEON.

Example challenge:

(Math.floor(771898 * 694785) / (6909 + 3424)) % 5897

Automatically parsed and solved.

Response:

{
  "type": "enter_digits",
  "digits": "2523#"
}
Wikipedia Knowledge Integration

The agent queries the Wikipedia API to retrieve words from article summaries.

Example challenge:

Speak the 6th word in the entry summary for 'Kuiper_belt'

API used:

https://en.wikipedia.org/api/rest_v1/page/summary/{title}

Example response:

{
  "type": "speak_text",
  "text": "circumstellar"
}
Tech Stack

Node.js

WebSocket (ws)

REST API integration

Regex parsing

Dynamic evaluation

State memory handling
```

# Installation

Clone repository:

git clone https://github.com/rfdss/9428dc6e3ebd70c3.git neon-agent-puzzle

Enter folder:

cd neon-agent-puzzle

Install dependencies:

npm install ws
Run
node index.js

```json
Output example:

Connected to NEON...

Decoded:
Incoming vessel detected...

>> Sending digits: { type: 'enter_digits', digits: '5' }

Decoded:
Transmit your vessel authorization code...

>> Sending digits: { type: 'enter_digits', digits: '9428dc6e3ebd70c3#' }
Architecture
index.js

WebSocket Client
Message Decoder
Challenge Handler
 ├ Frequency Handler
 ├ Authorization Handler
 ├ Math Solver
 ├ Wikipedia Solver
 ├ Crew Manifest Generator
 └ Verification Handler

Transmission Memory
Key Design Decisions
Stateless Protocol → Stateful Agent

Although the NEON protocol is stateless, verification checkpoints require recalling previous transmissions.

This is handled through:

transmissionMemory
ASCII-only Sanitization

NEON rejects non-ASCII characters.

sanitize(text)
Length-Constrained Responses

Some transmissions require strict character ranges.

fitLength(text, min, max)
Example Challenges Solved
Frequency Selection
Respond on frequency 5

Response:

{ "type": "enter_digits", "digits": "5" }
Authorization Code
Transmit authorization code followed by pound key

Response:

9428dc6e3ebd70c3#
Math Challenge
Math.floor((54109 + 59620 + 63259) * 123 / 44) % 5883

Solved automatically.

Wikipedia Challenge
Speak the 7th word of Neutron_star

Solved via API.

Transmission Verification
Speak the 10th word of your earlier work experience transmission

Solved via memory system.
```