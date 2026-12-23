import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

const origin = process.env.SITE_ORIGIN || 'https://dustncodes.github.io';
const base = process.env.SITE_BASE ?? '/lanebook-website';

if (process.env.REQUIRE_RELEASE_APPROVAL === 'true') {
  const { operator, effectiveDate, privacyApproved } = JSON.parse(
    readFileSync(new URL('./src/content/release.json', import.meta.url), 'utf8'),
  );
  if (!operator?.name || !operator.address?.length || !operator.supportEmail ||
      !operator.privacyEmail || !effectiveDate || privacyApproved !== true) {
    throw new Error('Public build requires confirmed operator details, an effective date, and approved privacy notices.');
  }
}

export default defineConfig({
  site: origin,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
