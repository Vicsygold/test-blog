# DevBlog

A sleek, modern starter blog built with **Next.js App Router** and **Tailwind CSS**.

## Features

- Fast static rendering with the Next.js App Router
- Clean, minimalist UI with a sky-blue accent palette
- **Dark mode support** with system preference detection
- SEO-friendly metadata and a polished 404 page
- **Tag-based filtering** - Browse articles by topic
- **Full-text search** - Find articles by title, content, or tags
- **Responsive mobile navigation** with hamburger menu
- **Author profiles** with social media links
- **Reading time estimates** for each article
- **Social sharing buttons** on article pages
- **Related articles** recommendations
- **Reading progress indicator** for better UX
- **Syntax highlighting** for code blocks
- **Newsletter signup** form
- Modular structure for adding new posts and pages easily

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding a New Post

Posts are stored in [lib/data.ts](./lib/data.ts). Add a new entry to the `blogPosts` array:

```ts
{
  id: "4",
  title: "Your post title",
  excerpt: "A short summary.",
  content: "The full content of your post.",
  date: "2026-03-15",
  tags: ["Tag1", "Tag2"],
  author: {
    name: "Your Name",
    bio: "Your bio here.",
    social: {
      twitter: "https://twitter.com/yourhandle",
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourprofile",
    },
  },
}
```

## Features Overview

### Navigation
- **Desktop**: Clean header with logo and navigation links
- **Mobile**: Hamburger menu that expands to show all navigation options
- **Search**: Quick access to search functionality from the header

### Content Organization
- **Tags**: Click any tag on the homepage or article pages to filter by topic
- **Search**: Full-text search across titles, content, and tags
- **Reading Time**: Automatic calculation and display of estimated reading time

### Author Information
- **Profile Section**: Author bio and social links on the About page
- **Article Attribution**: Author info displayed on each article page

## Deployment

Deploy to Vercel (recommended) or any platform that supports Next.js.

```bash
npm run build
npm run start
```

---

Built with Next.js 16 and Tailwind CSS 4.
