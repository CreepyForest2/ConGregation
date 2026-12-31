PlayerEvents.loggedIn(event => {
    event.player.tell(["You are now playing ", Text.blue("ConGregation, "), 'on version ', Text.green("0.2")]);
    event.player.tell(["Please report pack issues to ", Text
        .gray("the GitHub repository, ").bold()
        .clickOpenUrl("https://github.com/CreepyForest2/ConGregation")
        .hover("Click to open")
    ]);
    event.player.tell(["and any questions and suggestions about the pack to ", Text
        .blue("the Discord.").bold()
        .clickOpenUrl("https://discord.gg/Uc5z5bQy8m")
        .hover("Click to open")
    ]);
})