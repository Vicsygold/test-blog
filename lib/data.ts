export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readingTime: string;
  tags: string[];
  author: {
    name: string;
    bio: string;
    avatar?: string;
    social: {
      twitter?: string;
      github?: string;
      linkedin?: string;
    };
  };
};

function computeReadingTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

const rawPosts = [
  {
    id: "1",
    title: "Understanding Next.js App Router",
    excerpt: "A deep dive into how routing works in modern Next.js applications.",
    content:
      "The App Router is a paradigm shift in Next.js. It leverages React Server Components to ship less JavaScript to the client. By default, components inside the 'app' directory are Server Components. This means they render on the server, making your blog blazingly fast!",
    date: "2026-03-10",
    tags: ["Next.js", "React", "Web Development"],
    author: {
      name: "Alex Johnson",
      bio: "Full-stack developer passionate about modern web technologies and clean code.",
      social: {
        twitter: "https://twitter.com/alexjohnson",
        github: "https://github.com/alexjohnson",
        linkedin: "https://linkedin.com/in/alexjohnson",
      },
    },
  },
  {
    id: "2",
    title: "Mastering Tailwind CSS",
    excerpt: "How to style your apps quickly without leaving your HTML.",
    content:
      "Tailwind CSS is a utility-first CSS framework. Instead of writing separate CSS files, you use classes like 'bg-sky-500' and 'text-white' directly on your elements. It makes sticking to a strict color palette—like our skyblue, white, and black theme—incredibly easy.",
    date: "2026-03-12",
    tags: ["CSS", "Tailwind", "Frontend"],
    author: {
      name: "Alex Johnson",
      bio: "Full-stack developer passionate about modern web technologies and clean code.",
      social: {
        twitter: "https://twitter.com/alexjohnson",
        github: "https://github.com/alexjohnson",
        linkedin: "https://linkedin.com/in/alexjohnson",
      },
    },
  },
  {
    id: "3",
    title: "Why Color Theory Matters in Dev",
    excerpt: "Using Skyblue, Black, and White to create clean UI.",
    content:
      "Minimalist color palettes reduce cognitive load for users. White backgrounds with black text ensure maximum readability, while a vibrant accent color like Skyblue draws the eye to important elements like links, buttons, and navigation headers.",
    date: "2026-03-13",
    tags: ["Design", "UX", "Color Theory"],
    author: {
      name: "Alex Johnson",
      bio: "Full-stack developer passionate about modern web technologies and clean code.",
      social: {
        twitter: "https://twitter.com/alexjohnson",
        github: "https://github.com/alexjohnson",
        linkedin: "https://linkedin.com/in/alexjohnson",
      },
    },
  },
  {
    id: "4",
    title: "Building Accessible Web Components",
    excerpt: "Creating inclusive user interfaces that work for everyone.",
    content:
      "Web accessibility is crucial for modern web development. It ensures that websites are usable by people with disabilities, including those using screen readers, keyboard navigation, or other assistive technologies. When building components, always consider ARIA attributes, semantic HTML, and keyboard interactions. A good rule of thumb is to test your components with only a keyboard - if they work without a mouse, they're likely accessible to most users.",
    date: "2026-03-15",
    tags: ["Accessibility", "Web Development", "UX"],
    author: {
      name: "Alex Johnson",
      bio: "Full-stack developer passionate about modern web technologies and clean code.",
      social: {
        twitter: "https://twitter.com/alexjohnson",
        github: "https://github.com/alexjohnson",
        linkedin: "https://linkedin.com/in/alexjohnson",
      },
    },
  },
  {
    id: "5",
    title: "The Power of TypeScript",
    excerpt: "How static typing can improve your JavaScript development experience.",
    content:
      "TypeScript brings static typing to JavaScript, catching errors at compile time rather than runtime. It provides better IDE support with autocompletion, refactoring tools, and inline documentation. While it adds some overhead during development, the benefits of catching bugs early and having self-documenting code far outweigh the costs. Modern React projects with TypeScript offer the best developer experience available today.",
    date: "2026-03-18",
    tags: ["TypeScript", "JavaScript", "Development Tools"],
    author: {
      name: "Alex Johnson",
      bio: "Full-stack developer passionate about modern web technologies and clean code.",
      social: {
        twitter: "https://twitter.com/alexjohnson",
        github: "https://github.com/alexjohnson",
        linkedin: "https://linkedin.com/in/alexjohnson",
      },
    },
  },
  {
    id: "6",
    title: "Optimizing React Performance",
    excerpt: "Techniques to make your React applications faster and more efficient.",
    content:
      "React performance optimization involves understanding how React works under the hood. Key techniques include using React.memo for component memoization, implementing useMemo and useCallback for expensive computations, and optimizing re-renders with proper dependency arrays. Code splitting with dynamic imports and lazy loading can significantly reduce initial bundle sizes. Always profile your application with React DevTools to identify bottlenecks before optimizing.",
    date: "2026-03-20",
    tags: ["React", "Performance", "JavaScript"],
    author: {
      name: "Alex Johnson",
      bio: "Full-stack developer passionate about modern web technologies and clean code.",
      social: {
        twitter: "https://twitter.com/alexjohnson",
        github: "https://github.com/alexjohnson",
        linkedin: "https://linkedin.com/in/alexjohnson",
      },
    },
  },
  {
    id: "7",
    title: "Modern JavaScript Patterns",
    excerpt: "Essential patterns every developer should know in 2026.",
    content:
      "JavaScript has evolved tremendously, and understanding modern patterns is crucial for writing maintainable code. Here are some key patterns:\n\n**Optional Chaining**\n\nInstead of checking for null/undefined at each level:\n\n```javascript\nconst user = response?.data?.user?.name || 'Anonymous';\n```\n\n**Nullish Coalescing**\n\nProvides a default value only when the left side is null or undefined:\n\n```javascript\nconst timeout = config.timeout ?? 5000;\n```\n\n**Template Literals**\n\nFor cleaner string interpolation:\n\n```javascript\nconst greeting = `Hello, ${user.name}! Welcome to ${site.title}.`;\n```\n\n**Async/Await with Error Handling**\n\n```javascript\ntry {\n  const data = await fetchData();\n  processData(data);\n} catch (error) {\n  console.error('Failed to fetch data:', error);\n  showErrorMessage(error.message);\n}\n```\n\nThese patterns make your code more readable and less error-prone.",
    date: "2026-03-22",
    tags: ["JavaScript", "Patterns", "ES6+"],
    author: {
      name: "Alex Johnson",
      bio: "Full-stack developer passionate about modern web technologies and clean code.",
      social: {
        twitter: "https://twitter.com/alexjohnson",
        github: "https://github.com/alexjohnson",
        linkedin: "https://linkedin.com/in/alexjohnson",
      },
    },
  },
];

export const blogPosts: BlogPost[] = rawPosts.map((post) => ({
  ...post,
  readingTime: computeReadingTime(post.content),
}));

export const getAllTags = () => {
  const tags = new Set<string>();
  blogPosts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
};

export const getPostsByTag = (tag: string) => {
  return blogPosts.filter((post) => post.tags.includes(tag));
};

export const getRelatedPosts = (currentPostId: string, limit: number = 3) => {
  const currentPost = blogPosts.find((post) => post.id === currentPostId);
  if (!currentPost) return [];

  // Find posts that share tags with the current post
  const relatedPosts = blogPosts
    .filter((post) => post.id !== currentPostId)
    .map((post) => ({
      ...post,
      sharedTags: post.tags.filter((tag) => currentPost.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.sharedTags - a.sharedTags)
    .slice(0, limit);

  return relatedPosts;
};

export const searchPosts = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return blogPosts.filter((post) =>
    post.title.toLowerCase().includes(lowerQuery) ||
    post.excerpt.toLowerCase().includes(lowerQuery) ||
    post.content.toLowerCase().includes(lowerQuery) ||
    post.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
};
