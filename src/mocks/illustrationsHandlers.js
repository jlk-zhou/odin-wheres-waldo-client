import { http, HttpResponse } from "msw";

export const illustrationsHandlers = [
  http.get("/illustrations", () => {
    return HttpResponse.json([
      {
        id: "f4583b23-9025-4575-840d-5fc93e4bbd1f",
        name: "RoboTown",
        artistId: "d9dcb9aa-c402-475f-9b82-23264cba2bdb",
        widthPx: 2000,
        heightPx: 8000,
        resourceUrl:
          "https://res.cloudinary.com/deohvijjz/image/upload/v1781776364/map_fl1qsu.jpg",
      },
    ]);
  }),

  http.get("/illustrations/:illustrationId/characters", () => {
    return HttpResponse.json([
      {
        id: "8f518682-e6f6-40f3-b174-5291988b1e75",
        name: "Botchan",
        illustrationId: "f4583b23-9025-4575-840d-5fc93e4bbd1f",
        xStartPx: 1645,
        yStartPx: 5885,
        xEndPx: 1700,
        yEndPx: 6010,
        imageUrl:
          "https://res.cloudinary.com/deohvijjz/image/upload/v1781776362/botchan_tobmwu.png",
      },
      {
        id: "8189cecf-c9f6-47e6-8eaa-dd6492866272",
        name: "Bathing Ape",
        illustrationId: "f4583b23-9025-4575-840d-5fc93e4bbd1f",
        xStartPx: 1200,
        yStartPx: 5490,
        xEndPx: 1330,
        yEndPx: 5620,
        imageUrl:
          "https://res.cloudinary.com/deohvijjz/image/upload/v1781776361/bathing-ape_y7rsj3.png",
      },
      {
        id: "fddd6711-6a5d-48e3-a5e7-f83287cf87f9",
        name: "Kumamon",
        illustrationId: "f4583b23-9025-4575-840d-5fc93e4bbd1f",
        xStartPx: 1200,
        yStartPx: 7340,
        xEndPx: 1310,
        yEndPx: 7450,
        imageUrl:
          "https://res.cloudinary.com/deohvijjz/image/upload/v1781776362/kumamon_evq4om.png",
      },
    ]);
  }),

  http.get("/illustrations/:illustrationId/artist", () => {
    return HttpResponse.json({
      id: "d9dcb9aa-c402-475f-9b82-23264cba2bdb",
      name: "Egor Klyuchnyk",
      website: "https://chekavo.artstation.com/",
    });
  }),
];
