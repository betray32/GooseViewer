// Usage: node scripts/require-os.cjs <win32|darwin|linux>
const want = process.argv[2];
if (process.platform !== want) {
  console.error(`This package must be built on ${want} (you are on ${process.platform}). Clone the repo on that system or use the GitHub Actions workflow.`);
  process.exit(1);
}
