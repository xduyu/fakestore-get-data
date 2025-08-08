```markdown
# Next.js + TypeScript Users App

A simple Next.js project using TypeScript and the App Router that displays:

- A list of users fetched from the public JSONPlaceholder API
- User detail pages with dynamic routing
- Server components with data fetching on the server
- Basic type safety with TypeScript

---

## Getting Started

1. Clone the repository:
```bash
git clone https://github.com/xduyu/fakestore-get-data.git
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000/products](http://localhost:3000/products) in your browser.

---

## Project Structure

* `app/products/page.tsx` — products list page
* `app/products/[id]/page.tsx` — product detail page

---

## Features

* Dynamic routing with `[id]`
* Server-side data fetching with async components
* TypeScript for type safety and better DX

---

## Learn More

* [Next.js Docs](https://nextjs.org/docs)
* [TypeScript Docs](https://www.typescriptlang.org/docs/)
* [Tailwind CSS Docs](https://tailwindcss.com/docs)