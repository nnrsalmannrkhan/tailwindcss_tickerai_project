import { resolve } from "path";
    import { defineconfig } from "vite";

    export default defineconfig({
        build: {
            rollupOptions: {
                input: {
                    main: resolve(_dirname, "index.html"),
                    news: resolve(_dirname, "news.html"),
                },
            },
        },
    });