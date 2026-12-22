/** @type {import('next').NextConfig} */
module.exports = {
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    images: {
        qualities: [75, 95],
    },
};
