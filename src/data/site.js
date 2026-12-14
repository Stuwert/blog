require("dotenv").config();

// Career start date. Years of experience round up from here, so the
// number on the site stays current on every build.
const careerStart = new Date("2015-10-01");
const msPerYear = 365.25 * 24 * 60 * 60 * 1000;
const yearsOfExperience = Math.ceil((Date.now() - careerStart) / msPerYear);

module.exports = {
  careerStart: careerStart.toISOString().slice(0, 10),
  yearsOfExperience,
  name: "Stuart Urback",
  description: "The hosting spot for my ",
  url: "https://urback.net",
  author: {
    name: "Author Name",
    email: "author@site.com",
    twitterHandle: "author_handle",
  },
  defaultSocialImage: "/images/default-social-image.png",
  headerLinks: [
    {
      text: "Administration of Play",
    },
    {
      text: "Tags",
      url: "/tags",
      external: false,
    },
    {
      text: "Best Writing",
      url: "/best",
      external: false,
    },
    {
      text: "Resume",
      url: "https://docs.google.com/document/d/1N1d24zfVuIihlgOCRMhgmAKLwWsPo5E5/edit?usp=sharing&ouid=101748852398757749356&rtpof=true&sd=truehttps://docs.google.com/document/d/1ch8Z_xDblrSynHFDzeMpSzZJ1ggEshrJgeK19PlE3gQ/edit?usp=sharing",
      external: true,
    },
  ],
  socialLinks: [
    {
      text: "GitHub",
      url: "https://github.com/stuwert",
      external: true,
    },
    {
      text: "Linkedin",
      url: "https://linkedin.com/in/stuwert",
      external: true,
    },
    {
      text: "Writing about Game Design",
      url: "https://curate.games",
      external: true,
    },
  ],
  footerLinks: [
    {
      text: "RSS",
      url: "/feed.xml",
      external: true,
    },
  ],
  showFooterAttribution: true,
  isDevEnvironment:
    process.env.IS_DEV_ENVIRONMENT && process.env.IS_DEV_ENVIRONMENT === "true",
};
