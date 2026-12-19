import {App} from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`hello <@${event.user}>. you have entered the cheese wedge kaboom domain :salivating:`)
        }
    })
    app.event('message', async ({ message, say }) => {
        if ('text' in message && message.text === "im a turd"){

            await say(`OMGGG <@${message.user}> IS A TURDDDD EWW STINKYYYYYYYYYYYYYY (<3)`)
        }
    })
    app.command("/explode", async ({ command, ack, respond }) =>{
        await ack();
        await respond(`... <@${command.user_id}>. you dare wake me up. wow yor so uncool like you wont even let a bro sleep. :skulk: i thought you were cool man :claude-head-shaking-horizontally:.`)
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info("bots up")
})();


