const fs = require('fs');
const os = require('os');
const path = require('path');

// Run Strapi with the Node version from .nvmrc (installed with nvm), whatever
// Node version runs the PM2 daemon. Other apps on the same PM2 are not affected.
function nvmNode() {
  const wanted = fs.readFileSync(path.join(__dirname, '.nvmrc'), 'utf8').trim().replace(/^v/, '');
  const dir = path.join(process.env.NVM_DIR || path.join(os.homedir(), '.nvm'), 'versions', 'node');
  const installed = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const match = installed
    .filter((v) => v.slice(1) === wanted || v.slice(1).startsWith(wanted + '.'))
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))[0];
  if (!match) throw new Error(`Node ${wanted} introuvable : lancez "nvm install" dans ${__dirname}`);
  return path.join(dir, match, 'bin', 'node');
}

const node = nvmNode();

module.exports = {
  apps: [
    {
      name: 'strapi-trico-1345',
      cwd: __dirname,
      // Fork mode: in cluster mode PM2 ignores `interpreter` and uses its own Node.
      exec_mode: 'fork',
      instances: 1,
      script: 'node_modules/@strapi/strapi/bin/strapi.js',
      args: 'start',
      interpreter: node,
      env: {
        NODE_ENV: 'production',
        PATH: path.dirname(node) + path.delimiter + process.env.PATH,
      },
      exp_backoff_restart_delay: 100,
    },
  ],
};
