
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const os = require('node:os');

const isWindows = process.platform === 'win32';

const baseFolder = isWindows
  ? path.join(
      process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'),
      'ASP.NET',
      'https'
    )
  : path.join(os.homedir(), '.aspnet', 'https');

const certificateArg = process.argv
  .find(arg => /^--name=/i.test(arg));

const certificateName = certificateArg
  ? certificateArg.substring(certificateArg.indexOf('=') + 1)
  : process.env.npm_package_name;

if (!certificateName) {
  console.error(
    'Invalid certificate name. Use --name=app or run through an npm script.'
  );
  process.exit(1);
}

const certFilePath = path.join(baseFolder, `${certificateName}.pem`);
const keyFilePath = path.join(baseFolder, `${certificateName}.key`);

try {
  fs.mkdirSync(baseFolder, { recursive: true });

  if (fs.existsSync(certFilePath) && fs.existsSync(keyFilePath)) {
    console.log('HTTPS development certificate already exists.');
    process.exit(0);
  }

  console.log('Generating ASP.NET Core HTTPS certificate...');

  const result = spawnSync(
    'dotnet',
    [
      'dev-certs',
      'https',
      '--export-path',
      certFilePath,
      '--format',
      'Pem',
      '--no-password'
    ],
    { stdio: 'inherit' }
  );

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status || 1);
  }

  if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
    throw new Error('Certificate files were not generated correctly.');
  }

  console.log('HTTPS certificate generated successfully.');
} catch (error) {
  console.error('HTTPS certificate error:', error.message);
  process.exit(1);
}
