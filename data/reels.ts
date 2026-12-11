/* real edited reels. Thumbnails are local JPEGs (Instagram's CDN URLs are
   signed and expire). `instagramId` feeds the on-page lightbox embed; `url`
   is the small "open on Instagram" icon link.

   No founder names are shown under the reels: neither the code nor the reels
   themselves state one, and nothing here is guessed. Add a `founder` field
   (and render it in components/ReelGrid.tsx) only once a name is confirmed. */
export type Reel = {
  id: string;
  thumb: string;
  instagramId: string;
  url: string;
  label: string;
  /** what the reel was for, shown under the tile */
  purpose: string;
};

/* the "pov: you just got into YC" reel leads: it speaks directly to this
   audience */
export const REELS: Reel[] = [
  {
    id: "yc-pov",
    thumb: "/reel-2.jpg",
    instagramId: "Da6VKk5hXMQ",
    url: "https://www.instagram.com/reel/Da6VKk5hXMQ/",
    label: "“pov: you just got into YC” reel",
    purpose: "Getting into YC",
  },
  {
    id: "meadow-update",
    thumb: "/reel-1.jpg",
    instagramId: "Da3O-cqhQZl",
    url: "https://www.instagram.com/reel/Da3O-cqhQZl/",
    label: "Meadow July product update reel",
    purpose: "Meadow product update",
  },
  {
    id: "vintage-desk",
    thumb: "/reel-3.jpg",
    instagramId: "DaxkQqlzKPm",
    url: "https://www.instagram.com/reel/DaxkQqlzKPm/",
    label: "Founder desk-setup reel",
    purpose: "Founder desk setup",
  },
  {
    id: "editing-timeline",
    thumb: "/reel-4.jpg",
    instagramId: "DUvgu4AEzJ5",
    url: "https://www.instagram.com/reel/DUvgu4AEzJ5/",
    label: "Behind-the-scenes editing reel",
    purpose: "How the edit gets made",
  },
];
