/** @type {import('next').NextConfig} */
module.exports = {
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    // Static site for Apache (cPanel): `npm run build` writes it to out/
    output: "export",
    // Apache serves /page as a redirect to /page/
    trailingSlash: true,
    images: {
        unoptimized: true,
    },
};
