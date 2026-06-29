import { http, HttpResponse } from "msw";

export const recordsHandlers = [
  http.get("/records", () => {
    return HttpResponse.json([
      {
        id: "47a6be45-4fe7-4769-98a2-e4ed6651b033",
        playerId: "33aa4c6b-7fd3-48fc-9bd4-988106739b5e",
        durationMs: 28739,
        player: {
          id: "33aa4c6b-7fd3-48fc-9bd4-988106739b5e",
          name: "Awesome Aardvark",
        },
      },
      {
        id: "9cc394d3-d46e-449b-80e2-0c42ccc0ce97",
        playerId: "67481de7-e226-4271-804a-58fe14d41e16",
        durationMs: 30298,
        player: {
          id: "67481de7-e226-4271-804a-58fe14d41e16",
          name: "Skillful Squirrel",
        },
      },
      {
        id: "75392917-327b-4f7c-9c94-50ea5b8e5312",
        playerId: "30fec8eb-671e-4fa1-aeb1-832b490f7330",
        durationMs: 40392,
        player: {
          id: "30fec8eb-671e-4fa1-aeb1-832b490f7330",
          name: "Muscular Mouse",
        },
      },
      {
        id: "26fc0cd0-f092-4ebf-958a-8577ef7f3cc5",
        playerId: "e07c6ac0-5f42-4c6b-9e51-daa22c808f47",
        durationMs: 50398,
        player: {
          id: "e07c6ac0-5f42-4c6b-9e51-daa22c808f47",
          name: "Wimpy Wolf",
        },
      },
      {
        id: "ea70e68e-e1c5-4635-9867-8adb7d6b48e9",
        playerId: "bb1d97ab-b534-463d-9bbe-b015c1085d48",
        durationMs: 53920,
        player: {
          id: "bb1d97ab-b534-463d-9bbe-b015c1085d48",
          name: "Dainty Dingo",
        },
      },
      {
        id: "029c9d85-3493-4412-9120-5c35c52a3d49",
        playerId: "2dd54261-260e-4fd4-84ad-b37aeedeeba1",
        durationMs: 54000,
        player: {
          id: "2dd54261-260e-4fd4-84ad-b37aeedeeba1",
          name: "Giant Giraffe",
        },
      },
      {
        id: "ae1e83ca-92ac-4897-a6f2-4c2c234d69fe",
        playerId: "cbcaf604-8800-4050-8659-af338dfbd10b",
        durationMs: 56489,
        player: {
          id: "cbcaf604-8800-4050-8659-af338dfbd10b",
          name: "Puffy Penguin",
        },
      },
      {
        id: "1217e4cf-f48d-47fa-897c-0558ed072578",
        playerId: "bf22f383-31da-40c7-bd7b-7699727f3272",
        durationMs: 66530,
        player: {
          id: "bf22f383-31da-40c7-bd7b-7699727f3272",
          name: "Optimistic Opossum",
        },
      },
      {
        id: "b58fcb2c-19a4-408f-a46e-02b918d49175",
        playerId: "ca32abdc-90c1-4539-85d6-09e4c87a1cd8",
        durationMs: 67932,
        player: {
          id: "ca32abdc-90c1-4539-85d6-09e4c87a1cd8",
          name: "Calm Capybara",
        },
      },
      {
        id: "c6bd8d5d-95e7-43c3-84d3-c7da820e956c",
        playerId: "142e9cfb-3d6b-4212-b803-259b1550264d",
        durationMs: 68293,
        player: {
          id: "142e9cfb-3d6b-4212-b803-259b1550264d",
          name: "Kind Kitten",
        },
      },
    ]);
  }),
];
