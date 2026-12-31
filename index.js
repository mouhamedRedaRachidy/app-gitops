const express = require('express');
const { version: packageVersion } = require('./package.json');

const app = express();

// Version et environnement : modifiables ici ou via les variables d'environnement
// APP_VERSION / APP_ENV (pratique pour un déploiement GitOps).
const ENVIRONMENT = process.env.APP_ENV || process.env.NODE_ENV || 'development';
const VERSION = process.env.APP_VERSION || packageVersion;
const PORT = 3010;

app.get('/', (req, res) => {
  res.json({
    environment: ENVIRONMENT,
    version: VERSION,
    message: `Hello from ${ENVIRONMENT} version ${VERSION}`,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT} (${ENVIRONMENT} v${VERSION})`);
  });
}

module.exports = app;
