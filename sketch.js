const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const screen = {
        width: 400,
        height: 400,
        title: "CATCH THE BALL",
        fps: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);

    return { screen };
};

const update = (world) => {};

const draw = (world) => {
    const {
        screen: { width, height },
    } = world;

    r.BeginDrawing();
    r.DrawRectangleGradientV(0, 0, width, height, r.DARKBLUE, r.SKYBLUE);

    r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
