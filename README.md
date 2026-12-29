# Evans Ogbeide — Portfolio

A responsive, light-theme portfolio built with Next.js and React. It includes all 10 projects, project filtering/search, status labels, and media placeholders for screenshots or demo videos.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open http://localhost:3000

## Add project screenshots or videos

Put media files in `public/projects/`, then edit the matching project in `app/page.tsx`.

Example image:
```ts
mediaFile: "/projects/frostguard-preview.png",
mediaType: "image",
```

Example video:
```ts
mediaFile: "/projects/traffic-demo.mp4",
mediaType: "video",
```

If `mediaFile` is omitted, the designed placeholder remains visible.

## Add project links

In each project object in `app/page.tsx`, add:
```ts
github: "https://github.com/your-username/repository",
demo: "https://your-live-demo-url",
```
Then add the link UI where desired. No repository or demo URLs have been invented.

## Personal links

- GitHub: https://github.com/Evansowaifo
- LinkedIn: https://www.linkedin.com/in/evans-ogbeide-23495a265/

The contact email button is intentionally left unconfigured until an email address is supplied.

## Before publishing

- Review every project description and technology list.
- Add verified repository/demo links.
- Add screenshots or demo videos.
- Add your preferred contact email.
- Check whether any organization/client project needs permission before publishing screenshots or details.

## Lyrimod case study

The section lives in `app/lyrimod.tsx` and `app/lyrimod.css`; its media is in `public/projects/lyrimod/`.
