use std::sync::LazyLock;
use dotenvy::{dotenv, var};

static BOT_USER_TOKEN: LazyLock<String> = LazyLock::new(|| var("BOT_USER_TOKEN").unwrap());
static CHANNEL_ID: LazyLock<String> = LazyLock::new(|| var("CHANNEL_ID").unwrap());

fn main() {
    
}
