# generateStaticParams vs generateMetadata

## TL;DR
**You need BOTH!** They serve completely different purposes:
- `generateStaticParams` → **"Which pages to build?"**
- `generateMetadata` → **"What SEO data for each page?"**

---

## Detailed Comparison

### `generateStaticParams`

**Purpose:** Pre-rendering / Static Site Generation (SSG)

**Tells Next.js:** "Here are all the possible dynamic routes you need to build at build time"

**Example:**
```typescript
export async function generateStaticParams() {
  const slugs = await getCaseSlugs(); 
  // Returns: ['case-1', 'case-2', 'case-3']
  
  return slugs.map((slug) => ({ slug }));
  // Returns: [{ slug: 'case-1' }, { slug: 'case-2' }, { slug: 'case-3' }]
}
```

**What Next.js does:**
1. Calls this function during `npm run build`
2. Gets the list of all possible parameter combinations
3. Pre-renders HTML files for each combination
4. Stores them as static files

**Result:**
```
.next/server/pages/cases/
  ├── case-1.html
  ├── case-2.html
  └── case-3.html
```

**Benefits:**
- ⚡ Lightning-fast page loads (serving static HTML)
- 📊 Better SEO (pages are crawlable immediately)
- 💰 Lower server costs (no runtime rendering)
- 🚀 Works offline with Service Workers

**Without it:**
- Pages would be generated on first request (ISR - Incremental Static Regeneration)
- Slower first load for users
- More server processing

---

### `generateMetadata`

**Purpose:** SEO & Social Media Metadata

**Tells Next.js:** "Here's the specific SEO metadata for this particular page"

**Example:**
```typescript
export async function generateMetadata({ params }) {
  const caseData = await fetchCaseBySlug(params.slug);
  
  return {
    title: caseData.title,
    description: caseData.abstract,
    openGraph: { /* social sharing data */ },
    // ... more metadata
  }
}
```

**What Next.js does:**
1. Calls this function for each page (at build time for static pages)
2. Gets page-specific metadata
3. Generates appropriate `<head>` tags
4. Injects them into the HTML

**Result (in HTML):**
```html
<head>
  <title>Improving Global Search Relevance | SK Good Tech</title>
  <meta name="description" content="Strengthening search quality..." />
  <meta property="og:title" content="..." />
  <meta property="og:image" content="..." />
  <!-- ... etc -->
</head>
```

**Benefits:**
- 🔍 Better search engine rankings (unique, relevant metadata)
- 📱 Rich social media previews (Twitter cards, Facebook previews)
- 🎯 Improved click-through rates from search results
- 🤖 Better content understanding by search engines

**Without it:**
- All pages would use the same metadata from `layout.tsx`
- Poor SEO (duplicate titles/descriptions)
- Generic social media shares
- Lower search rankings

---

## Real-World Example

Let's say you have 3 case studies:

### Step 1: Build Time

```typescript
// generateStaticParams runs ONCE
generateStaticParams()
  └─> Returns: [
        { slug: 'search-relevance' },
        { slug: 'supply-chain' },
        { slug: 'box-car' }
      ]

// Next.js says: "Okay, I need to build 3 pages"
```

### Step 2: For Each Page

```typescript
// generateMetadata runs FOR EACH slug
generateMetadata({ params: { slug: 'search-relevance' } })
  └─> Returns: {
        title: 'Improving Global Search Relevance',
        description: 'Strengthening search quality...',
        // ...
      }

generateMetadata({ params: { slug: 'supply-chain' } })
  └─> Returns: {
        title: 'Demand Forecasting and Supply Chain',
        description: 'Building reliable production-grade ML...',
        // ...
      }

// And so on...
```

### Step 3: Result

```
✅ /cases/search-relevance
   - Static HTML file
   - Unique title: "Improving Global Search Relevance"
   - Unique description: "Strengthening search quality..."
   - Unique OG image

✅ /cases/supply-chain
   - Static HTML file
   - Unique title: "Demand Forecasting and Supply Chain"
   - Unique description: "Building reliable production-grade ML..."
   - Unique OG image

✅ /cases/box-car
   - Static HTML file
   - Unique title: "Optimization Program for the Box Car"
   - Unique description: "AI-powered coordination system..."
   - Unique OG image
```

---

## When to Use What

### Use `generateStaticParams` when:
- ✅ You have dynamic routes: `[slug]`, `[id]`, etc.
- ✅ You want pages pre-rendered at build time
- ✅ Content doesn't change frequently
- ✅ You want the fastest possible page loads
- ✅ You can list all possible routes (finite set)

### Use `generateMetadata` when:
- ✅ You need unique SEO data per page
- ✅ You want good search engine rankings
- ✅ You want rich social media previews
- ✅ Each page has different content
- ✅ You care about click-through rates

### Use BOTH when:
- ✅ You have dynamic content routes (like case studies, blog posts, products)
- ✅ You want maximum performance + SEO
- ✅ **This is the most common scenario!**

---

## Common Patterns

### Pattern 1: Blog Posts
```typescript
// pages/blog/[slug]/page.tsx

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    // ...
  };
}
```

### Pattern 2: Product Pages
```typescript
// pages/products/[id]/page.tsx

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(p => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const product = await getProduct(params.id);
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [product.image],
    },
  };
}
```

### Pattern 3: Multi-Level Dynamic Routes
```typescript
// pages/[category]/[slug]/page.tsx

export async function generateStaticParams() {
  const categories = await getCategories();
  const paths = [];
  
  for (const cat of categories) {
    const items = await getItemsByCategory(cat.id);
    items.forEach(item => {
      paths.push({
        category: cat.slug,
        slug: item.slug
      });
    });
  }
  
  return paths;
}

export async function generateMetadata({ params }) {
  const item = await getItem(params.category, params.slug);
  return { title: item.title, /* ... */ };
}
```

---

## Performance Tips

### Tip 1: Share Data Fetching
Both functions might fetch the same data. Next.js automatically deduplicates fetch requests:

```typescript
// This is automatically cached and deduplicated
export async function generateMetadata({ params }) {
  const data = await fetch(`/api/case/${params.slug}`); // Fetch 1
  return { title: data.title };
}

export default async function Page({ params }) {
  const data = await fetch(`/api/case/${params.slug}`); // Same fetch, cached!
  return <div>{data.title}</div>;
}
```

### Tip 2: Limit Static Params for Large Sites
```typescript
export async function generateStaticParams() {
  const slugs = await getCaseSlugs();
  
  // Only pre-render top 10, rest use ISR
  return slugs.slice(0, 10).map(slug => ({ slug }));
}

export const dynamicParams = true; // Allow other slugs at runtime
```

### Tip 3: Use Parallel Data Fetching
```typescript
export async function generateMetadata({ params }) {
  // Fetch multiple things in parallel
  const [caseData, relatedData] = await Promise.all([
    fetchCaseBySlug(params.slug),
    fetchRelatedCases(params.slug)
  ]);
  
  return { /* ... */ };
}
```

---

## Summary Table

| Feature | generateStaticParams | generateMetadata |
|---------|---------------------|------------------|
| **Purpose** | Pre-rendering routes | SEO metadata |
| **When it runs** | Build time | Build time + runtime |
| **Returns** | Array of params | Metadata object |
| **Required?** | No (but recommended for dynamic routes) | No (falls back to layout) |
| **Use for** | "Which pages to build?" | "What's in the `<head>`?" |
| **SEO Impact** | Indirect (faster pages) | Direct (titles, descriptions) |
| **Performance** | Critical | Important |
| **Typical use case** | All dynamic routes | Every page that needs unique SEO |

---

## What You Have Now ✅

In your `/cases/[slug]/page.tsx`:

1. ✅ `generateStaticParams` - Pre-renders all case study pages
2. ✅ `generateMetadata` - Unique SEO data for each case
3. ✅ JSON-LD structured data - Rich snippets for search engines
4. ✅ Full Open Graph tags - Beautiful social media previews

This is the **gold standard** for Next.js SEO! 🏆

---

## Testing Your Implementation

### 1. Check Build Output
```bash
npm run build
```
Look for: `○ (Static)` next to your case routes

### 2. Test Metadata
```bash
curl http://localhost:3000/cases/your-slug | grep -o '<title>.*</title>'
```

### 3. Validate JSON-LD
Use Google's [Rich Results Test](https://search.google.com/test/rich-results)

### 4. Preview Social Cards
Use [OpenGraph.xyz](https://www.opengraph.xyz/)
