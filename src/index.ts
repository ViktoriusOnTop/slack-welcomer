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
            app.logger.info("channel id: ", process.env.CHANNEL_ID)
            await say(`hello <@${event.user}>. you have entered the cheese wedge kaboom domain :salivating:`)
        }
    })
    app.event('message', async ({ message, say }) => {
        if ('text' in message && message.text === "im a turd"){

            await say(`OMGGG <@${message.user}> IS A TURDDDD EWW STINKYYYYYYYYYYYYYY (<3)`)
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info("bots up")
})();


