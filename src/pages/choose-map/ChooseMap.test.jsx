import React from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import routes from "../Routes.jsx";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import chooseRandom from "../../util/chooseRandom.js";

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

    // There are 1 map in our mock data so 1 button should be rendered
    expect(chooseMapButtons.length).toEqual(1);

    for (const button of chooseMapButtons) {
      expect(button).toBeInTheDocument();
    }
  });

  it("allows player to enter game by choosing a map", async () => {
    const user = userEvent.setup();
    // Get all choose map buttons
    const chooseMapMenu = await screen.findByRole("list");
    const chooseMapButtons = within(chooseMapMenu).getAllByRole("link");
    const chooseMapButton = chooseRandom(chooseMapButtons);

    // Clicking on a random choose map button should enter the game
    await user.click(chooseMapButton);

    // Player is first asked to find required characters
    const preGameMessage = await screen.findByRole("heading", {
      name: /find\sthese\scharacters/i,
    });
    expect(preGameMessage).toBeInTheDocument();
  });
});
