const loadConfig = () => {
    return {
        "port": process.env.PORT || 5000
    };
};

module.exports = loadConfig;