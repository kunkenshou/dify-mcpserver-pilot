export const createTool = (name, config, callback) => {
    return {
        name,
        config,
        callback,
    };
};
export const createToolCallback = (callback, options) => {
    return (args) => callback(args, options);
};
