// import type { Metadata } from "next";
// import { GeistSans } from "geist/font/sans";
// import { GeistMono } from "geist/font/mono";
// import Nav from "@/components/Nav";
// import profile from "@/data/profile.json";
// import { Motion, Progress } from "@/components/fx";
// import ThemeScript from "@/components/ThemeScript";
// import "./globals.css";
// import type { Metadata } from "next";

// const siteUrl = process.env.SITE_URL || "http://localhost:3000";

// export const metadata: Metadata = {
//   metadataBase: new URL(siteUrl),

//   title: {
//     default: "Aly Salem | Full-Stack Developer & Backend Engineer",
//     template: "%s | Aly Salem",
//   },

//   description:
//     "Aly Salem is a backend-focused full-stack developer specializing in Next.js, React, Node.js, Express.js, NestJS, REST APIs, and database development. Explore projects, technical skills, and professional experience.",

//   keywords: [
//     "Aly Salem",
//     "Aly Salem Developer",
//     "Full Stack Developer",
//     "Backend Developer",
//     "Backend Engineer",
//     "Software Engineer",
//     "Next.js Developer",
//     "React Developer",
//     "Node.js Developer",
//     "NestJS Developer",
//     "Express.js Developer",
//     "REST API Development",
//     "MongoDB",
//     "PostgreSQL",
//     "Database Design",
//     "Software Testing",
//     "Cybersecurity",
//     "Web Application Development",
//     "Full Stack Developer Egypt",
//     "Backend Developer Alexandria",
//     "Remote Software Developer",
//   ],

//   authors: [{ name: "Aly Salem" }],
//   creator: "Aly Salem",
//   applicationName: "Aly Salem Portfolio",

//   alternates: {
//     canonical: "/",
//   },

//   openGraph: {
//     type: "website",
//     url: "/",
//     locale: "en_US",
//     siteName: "Aly Salem Portfolio",
//     title: "Aly Salem | Full-Stack Developer & Backend Engineer",
//     description:
//       "I build full-stack web applications, scalable backend systems, and secure digital experiences using modern technologies.",
//     images: [
//       {
//         url: "/AboutPhoto.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Aly Salem - Full-Stack Developer and Backend Engineer",
//       },
//     ],
//   },

//   twitter: {
//     card: "summary_large_image",
//     title: "Aly Salem | Full-Stack Developer & Backend Engineer",
//     description:
//       "Backend-focused full-stack developer building web applications, APIs, and scalable backend systems.",
//     images: ["/AboutPhoto.jpg"],
//   },

//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//       "max-video-preview": -1,
//     },
//   },
// }; export default function Layout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
//       <head><ThemeScript /></head>
//       <body className="font-sans">
//         <Motion><Progress />
//           <Nav />
//           {/* <main className="wrap py-12 md:py-20">{children}</main> */}
//           <main className="m-0 w-full">{children}</main>
//           <footer className="wrap flex flex-wrap gap-5 border-t border-line py-8">
//             <span className="mr-auto">{profile.name}</span>
//             {Object.entries(profile.links).map(([l, u]) => <a key={l} href={u}>{l}</a>)}
//           </footer></Motion>
//       </body>
//     </html>
//   );
// }



import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Nav from "@/components/Nav";
import ThemeScript from "@/components/ThemeScript";
import { Motion, Progress } from "@/components/fx";
import profile from "@/data/profile.json";
import Loader from "@/components/Loader";
import "./globals.css";

const siteUrl = process.env.SITE_URL || "http://localhost:3000";
const title = "Aly Salem | Full-Stack Developer & Backend Engineer";
const description =
  "Aly Salem is a backend-focused full-stack developer in Alexandria, Egypt, building web apps and REST APIs with Next.js, React, Node.js and NestJS.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Aly Salem" },
  description,
  keywords: [
    "Aly Salem",
    "Full Stack Developer Egypt",
    "Backend Developer Alexandria",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "NestJS Developer",
    "REST API Development",
    "Software Testing",
    "Cybersecurity",
  ],
  authors: [{ name: "Aly Salem" }],
  creator: "Aly Salem",
  applicationName: "Aly Salem Portfolio",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Aly Salem Portfolio",
    title,
    description,
    images: [{ url: "/AboutPhoto.jpg", alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/AboutPhoto.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aly Salem",
  url: siteUrl,
  jobTitle: "Full-Stack Developer",
  address: { "@type": "PostalAddress", addressLocality: "Alexandria", addressCountry: "EG" },
  sameAs: Object.values(profile.links),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Motion>
          <Loader />
          <Progress />
          <Nav />
          <main className="m-0 w-full">{children}</main>
          <footer className="wrap flex flex-wrap gap-5 border-t border-line py-8">
            <span className="mr-auto">{profile.name}</span>
            {Object.entries(profile.links).map(([label, url]) => (
              <a key={label} href={url}>{label}</a>
            ))}
          </footer>
        </Motion>
      </body>
    </html>
  );
}