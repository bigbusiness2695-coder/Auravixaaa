# Complete Migration Script for Remaining Pages

## Automated Page Migration

Due to the large number of pages (22 total), here's a systematic approach to complete the migration:

### Pages Already Migrated
- ✅ `/` (Home) - app/page.tsx
- ✅ `/contact` - app/contact/page.tsx  
- ✅ `/pujas` - app/pujas/page.tsx

### Remaining Pages - Quick Migration Pattern

For each page, follow this pattern:

1. **Create page directory**: `app/[route-name]/`
2. **Create `page.tsx`** with metadata export
3. **Copy original JSX** to `[route-name]-client.tsx`
4. **Add `'use client'`** directive at top of client file
5. **Update imports** to use `@/` alias and Next.js Link

### Batch Commands (PowerShell)

```powershell
# Create all remaining directories
$dirs = @(
  "app\about",
  "app\pandits", 
  "app\video-proof",
  "app\how-online-puja-works",
  "app\muhurat",
  "app\sitemap",
  "app\payment",
  "app\services",
  "app\us\pujas",
  "app\us\online-puja-booking",
  "app\us\muhurat",
  "app\us\pandit",
  "app\our-spiritual-process",
  "app\video-proof-authenticity",
  "app\terms-of-spiritual-services",
  "app\design-lab",
  "app\divine-blessings"
)

foreach ($dir in $dirs) {
  New-Item -ItemType Directory -Force -Path $dir
}
```

### Page Template

```typescript
// app/[route]/page.tsx
import PageClient from './page-client';

export const metadata = {
  title: 'Page Title | Auravixa',
  description: 'Page description',
};

export default function Page() {
  return <PageClient />;
}
```

```typescript
// app/[route]/page-client.tsx
'use client';

import React from 'react';
// ... rest of original component code
// Update all imports to use @/ alias
// Replace react-router Link with next/link
// Replace useLocation with usePathname
// Replace useNavigate with useRouter

export default function PageClient() {
  // Original component code
}
```

### Dynamic Routes

**Global Puja Pages**: `app/[slug]/page.tsx`
```typescript
export default function PujaPage({ params }: { params: { slug: string } }) {
  return <PujaPageTemplate slug={params.slug} />;
}
```

**USA Puja Pages**: `app/us/[slug]/page.tsx`
```typescript
export default function USAPujaPage({ params }: { params: { slug: string } }) {
  return <PujaPageTemplate slug={params.slug} region="us" />;
}
```

### USA Home Page

**app/us/page.tsx**:
```typescript
import USAHome from './us-home-client';

export const metadata = {
  title: 'Vedic Puja Services for NRIs in USA | Auravixa',
  description: 'Book authentic Vedic Pujas from the USA. Expert Pandits in India perform rituals on your behalf.',
};

export default function Page() {
  return <USAHome />;
}
```

Copy `src/pages/USAHome.jsx` to `app/us/us-home-client.tsx` and add `'use client'`.

### Component Import Updates

In all client components, update:

```typescript
// OLD (Vite)
import Component from '../components/Component';
import { Link } from 'react-router-dom';
import { useLocation, useNavigate } from 'react-router-dom';

// NEW (Next.js)
import Component from '@/components/Component';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
```

### SEO Migration

Replace all `<Helmet>` usage:

```typescript
// OLD (react-helmet-async)
<Helmet>
  <title>Page Title</title>
  <meta name="description" content="..." />
</Helmet>

// NEW (Next.js metadata)
export const metadata = {
  title: 'Page Title',
  description: '...',
};
```

### Cleanup After Migration

```powershell
# Delete old files
Remove-Item -Recurse -Force src
Remove-Item vite.config.js
Remove-Item index.html
Remove-Item eslint.config.js
```

### Testing Checklist

```bash
# 1. Build test
npm run build

# 2. Dev server
npm run dev

# 3. Cloudflare build
npm run pages:build

# 4. Check all routes work
# Visit each route in browser

# 5. Verify SEO
# View page source, check meta tags

# 6. Test animations
# Ensure Framer Motion, GSAP work

# 7. Test 3D components
# Verify Three.js renders
```

### Priority Pages to Migrate Next

1. **app/us/page.tsx** - USA Home (high traffic)
2. **app/about/page.tsx** - About page
3. **app/pandits/page.tsx** - About Pandits
4. **app/video-proof/page.tsx** - Video Proof
5. **app/how-online-puja-works/page.tsx** - How It Works
6. **app/[slug]/page.tsx** - Dynamic puja pages
7. **app/us/[slug]/page.tsx** - USA dynamic puja pages

### Estimated Time Remaining

- Core pages (7): ~1 hour
- Secondary pages (15): ~1.5 hours  
- Testing & fixes: ~1 hour
- **Total: ~3.5 hours**

### Notes

- All pages with animations need `'use client'`
- All pages using hooks need `'use client'`
- Server components can be used for static content pages
- Dynamic routes need proper `generateStaticParams` for SSG
