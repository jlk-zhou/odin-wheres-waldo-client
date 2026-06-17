import React from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import routes from "../../routes/Routes";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import delay from "../../util/delay.js";

vi.mock(import("../../api/getIllustrations.js"), () => ({
  default: vi.fn(async () => {
    await delay(500);
    return {
      records: [
        {
          id: 1,
          name: "robo",
        },
        {
          id: 2,
          name: "uni",
        },
        {
          id: 3,
          name: "conference",
        },
      ],
    };
  }),
}));

vi.mock(import("../../api/getCharacters.js"), () => ({
  default: vi.fn(async () => {
    await delay(500);
    return {
      records: [
        {
          id: 1,
          name: "Kaonashi mock",
        },
        {
          id: 2,
          name: "Simpson mock",
        },
        {
          id: 3,
          name: "Goku mock",
        },
      ],
    };
  }),
}));

describe("Choose Map Page", () => {
  // Situate app at Choose Map page before each test
  beforeEach(async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/"],
    });
    render(<RouterProvider router={router} />);

    // Manually navigate from home page so API gets called
    const user = userEvent.setup();
    const startGameButton = await screen.findByRole("link", {
      name: /start\sgame/i,
    });
    await user.click(startGameButton);
  });

  it("renders the choose map buttons", async () => {
    const chooseMapMenu = screen.getByRole("list");
    const chooseMapButtons = within(chooseMapMenu).getAllByRole("link");

    // There are three maps in our mock data so three buttons should be rendered
    expect(chooseMapButtons.length).toEqual(3);

    for (const button of chooseMapButtons) {
      expect(button).toBeInTheDocument();
    }
  });

  it("allows player to enter game by choosing a map", async () => {
    const user = userEvent.setup();
    // // Get all choose map buttons
    const chooseMapMenu = await screen.findByRole("list");
    const chooseMapButtons = within(chooseMapMenu).getAllByRole("link");

    for (let i = 0; i < chooseMapButtons.length; i++) {
      // Clicking on each choose map button should enter the game
      const chooseMapMenu = await screen.findByRole("list");
      const chooseMapButtons = within(chooseMapMenu).getAllByRole("link");
      await user.click(chooseMapButtons[i]);

      // Player is first asked to find required characters
      const preGameMessage = await screen.findByRole("heading", {
        name: /find\sthese\scharacters/i,
      });
      expect(preGameMessage).toBeInTheDocument();

      // Navigate back to where the app started in the loop
      const mainMenuButton = await screen.findByRole("link", {
        name: /main\smenu/i,
      });
      await user.click(mainMenuButton);
      const startGameButton = await screen.findByRole("link", {
        name: /start\sgame/i,
      });
      await user.click(startGameButton);
     }
  });
});
