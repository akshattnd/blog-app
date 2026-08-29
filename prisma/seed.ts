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