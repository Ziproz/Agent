const { GoogleGenerativeAI } = require("@google/generative-ai");
const readline = require("readline");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function main() {
    const model = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });
    const chat = model.startChat({ history: [] });
    const terminal = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    console.log("התחלת שיחה עם Gemini. כתבי הודעה, או הקלידי 'יציאה' כדי לסיים.");
    terminal.setPrompt("> ");
    terminal.prompt();

    try {
        try {
            for await (const message of terminal) {
                if (message.trim().toLowerCase() === "יציאה" || message.trim().toLowerCase() === "exit") {
                    break;
                }

                if (!message.trim()) {
                    continue;
                }

                const result = await chat.sendMessage(message);
                console.log(`\nGemini:\n${result.response.text()}\n`);
                terminal.prompt();
            }
        } catch (error) {
            if (error.message !== "readline was closed") {
                throw error;
            }
        }
    } finally {
        terminal.close();
        console.log("השיחה הסתיימה.");
    }
}

main().catch((error) => {
    console.error(`שגיאה: ${error.message}`);
    process.exitCode = 1;
});
