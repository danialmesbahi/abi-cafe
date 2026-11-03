# «خواننده اینستاگرام» on the Germany bridge (read.mjs; docs/demo-server-fa.md → «اینستاگرام از راه پل»).
# The Playwright image already carries the browser; its version matches the repo's playwright.
FROM mcr.microsoft.com/playwright:v1.58.2-noble
WORKDIR /app
RUN npm init -y >/dev/null && npm install --omit=dev --no-audit --no-fund playwright@1.58.2
COPY read.mjs .
USER pwuser
CMD ["node", "read.mjs"]
