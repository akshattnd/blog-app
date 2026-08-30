import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

const posts = [
  {
    title: "Getting Started with Next.js",
    content:
      "Next.js is a powerful React framework for building modern web applications. In this post, we will explore the basics of routing, server components, and API routes.",
    excerpt: "Learn the basics of Next.js and its core features.",
    coverImage: "https://picsum.photos/seed/nextjs/1200/600",
    category: "Next.js",
    published: true,
  },
  {
    title: "Understanding React Server Components",
    content:
      "React Server Components allow components to render on the server and reduce the amount of JavaScript sent to the browser.",
    excerpt: "A simple introduction to React Server Components.",
    coverImage: "https://picsum.photos/seed/react/1200/600",
    category: "React",
    published: true,
  },
  {
    title: "TypeScript Tips for Better Code",
    content:
      "TypeScript can make large JavaScript applications easier to maintain. Learn about interfaces, generics, utility types, and type narrowing.",
    excerpt: "Useful TypeScript techniques for writing safer code.",
    coverImage: "https://picsum.photos/seed/typescript/1200/600",
    category: "TypeScript",
    published: true,
  },
  {
    title: "Building APIs with Next.js",
    content:
      "Next.js App Router provides Route Handlers that make it easy to create backend APIs inside your application.",
    excerpt: "Learn how to build REST APIs using Next.js.",
    coverImage: "https://picsum.photos/seed/api/1200/600",
    category: "Backend",
    published: true,
  },
  {
    title: "Introduction to Prisma",
    content:
      "Prisma is a modern ORM for TypeScript and JavaScript applications. It provides type-safe database queries and an excellent developer experience.",
    excerpt: "Learn how Prisma works with TypeScript applications.",
    coverImage: "https://picsum.photos/seed/prisma/1200/600",
    category: "Database",
    published: true,
  },
  {
    title: "PostgreSQL Indexing Explained",
    content:
      "Database indexes can significantly improve query performance. However, indexes also have costs, so they should be added based on actual query patterns.",
    excerpt: "Understand how PostgreSQL indexes improve performance.",
    coverImage: "https://picsum.photos/seed/postgres/1200/600",
    category: "Database",
    published: true,
  },
  {
    title: "Authentication in Modern Web Apps",
    content:
      "Authentication is one of the most important parts of a modern web application. Learn about sessions, cookies, access control, and protected routes.",
    excerpt: "Understand the fundamentals of web authentication.",
    coverImage: "https://picsum.photos/seed/auth/1200/600",
    category: "Authentication",
    published: true,
  },
  {
    title: "Building Scalable APIs",
    content:
      "A scalable backend should have clear separation between routes, validation, business logic, and database access.",
    excerpt: "Learn practical patterns for building scalable APIs.",
    coverImage: "https://picsum.photos/seed/backend/1200/600",
    category: "Backend",
    published: true,
  },
  {
    title: "Introduction to Docker",
    content:
      "Docker makes it easier to package applications and their dependencies into portable containers.",
    excerpt: "Learn the fundamentals of Docker and containers.",
    coverImage: "https://picsum.photos/seed/docker/1200/600",
    category: "DevOps",
    published: true,
  },
  {
    title: "Understanding Database Transactions",
    content:
      "Database transactions allow multiple operations to execute safely as a single unit. Prisma provides transaction APIs that make this easier to implement.",
    excerpt: "Learn why database transactions are important.",
    coverImage: "https://picsum.photos/seed/database/1200/600",
    category: "Database",
    published: true,
  },
  {
    title: "Draft: Advanced Next.js Architecture",
    content:
      "This is a draft post that is not ready to be published yet.",
    excerpt: "An upcoming article about Next.js architecture.",
    coverImage: "https://picsum.photos/seed/architecture/1200/600",
    category: "Next.js",
    published: false,
  },

  // 10 new posts
  {
    title: "Understanding the JavaScript Event Loop",
    content:
      "The JavaScript event loop allows asynchronous operations to run without blocking the main thread. Learn how the call stack, callback queue, and microtask queue work together.",
    excerpt: "Understand how JavaScript handles asynchronous code.",
    coverImage: "https://picsum.photos/seed/eventloop/1200/600",
    category: "JavaScript",
    published: true,
  },
  {
    title: "REST API Best Practices",
    content:
      "A well-designed REST API should use meaningful resources, HTTP methods, consistent status codes, validation, pagination, and predictable response formats.",
    excerpt: "Practical principles for designing clean REST APIs.",
    coverImage: "https://picsum.photos/seed/restapi/1200/600",
    category: "Backend",
    published: true,
  },
  {
    title: "Pagination in Web Applications",
    content:
      "Pagination helps applications handle large datasets efficiently. Learn how limit, offset, skip, total, and hasMore values can be used to build paginated APIs.",
    excerpt: "Learn how to build efficient paginated APIs.",
    coverImage: "https://picsum.photos/seed/pagination/1200/600",
    category: "Backend",
    published: true,
  },
  {
    title: "State Management with Zustand",
    content:
      "Zustand is a lightweight state management library for React applications. It provides a simple API for creating and accessing global application state.",
    excerpt: "Learn the basics of state management with Zustand.",
    coverImage: "https://picsum.photos/seed/zustand/1200/600",
    category: "React",
    published: true,
  },
  {
    title: "TanStack Query for Server State",
    content:
      "TanStack Query simplifies server-state management by providing caching, background refetching, mutations, pagination, and query invalidation.",
    excerpt: "Manage API data efficiently with TanStack Query.",
    coverImage: "https://picsum.photos/seed/tanstack/1200/600",
    category: "React",
    published: true,
  },
  {
    title: "Caching Strategies for Backend Systems",
    content:
      "Caching can significantly improve application performance by reducing repeated database and API requests. Redis is commonly used for fast in-memory caching.",
    excerpt: "Learn how caching improves backend performance.",
    coverImage: "https://picsum.photos/seed/caching/1200/600",
    category: "Backend",
    published: true,
  },
  {
    title: "Redis Fundamentals",
    content:
      "Redis is an in-memory data store commonly used for caching, sessions, queues, rate limiting, and real-time application features.",
    excerpt: "An introduction to Redis and its common use cases.",
    coverImage: "https://picsum.photos/seed/redis/1200/600",
    category: "Database",
    published: true,
  },
  {
    title: "Introduction to Data Structures",
    content:
      "Data structures provide efficient ways to organize and access data. Arrays, linked lists, stacks, queues, trees, and graphs are fundamental concepts for every developer.",
    excerpt: "Explore the fundamental data structures used in programming.",
    coverImage: "https://picsum.photos/seed/datastructures/1200/600",
    category: "DSA",
    published: true,
  },
  {
    title: "Binary Search Explained",
    content:
      "Binary search efficiently finds an element in a sorted collection by repeatedly dividing the search space in half. It provides O(log n) time complexity.",
    excerpt: "Learn binary search with an easy-to-understand approach.",
    coverImage: "https://picsum.photos/seed/binarysearch/1200/600",
    category: "DSA",
    published: true,
  },
  {
    title: "Git and GitHub Workflow",
    content:
      "Git helps developers track code changes and collaborate effectively. Learn about branches, commits, pull requests, merging, and resolving conflicts.",
    excerpt: "Learn a practical Git and GitHub workflow for development.",
    coverImage: "https://picsum.photos/seed/github/1200/600",
    category: "DevOps",
    published: true,
  },
];
async function main() {
  // Get an existing user
  const user = await prisma.user.findFirst();

  if (!user) {
    throw new Error(
      "No user found. Create a user through Better Auth before running the seed."
    );
  }

  console.log(`Using user: ${user.id}`);

  await prisma.post.deleteMany();

  await prisma.post.createMany({
    data: posts.map((post) => ({
      ...post,
      authorId: user.id,
    })),
  });

  console.log(`Created ${posts.length} posts`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });