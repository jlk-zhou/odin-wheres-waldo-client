import React from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import routes from "../../routes/Routes";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("Choose Map Page", () => {
  // Situate app at Choose Map page before each test
  beforeEach(() => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/", "/choose-map"],
      initialIndex: 1,
    });
    render(<RouterProvider router={router} />);
  });

  it("allows player to enter game by choosing a map", async () => {
    const user = userEvent.setup();

    // Get all choose map buttons
    const chooseMapMenu = screen.getByRole("list");
    const chooseMapButtons = within(chooseMapMenu).getAllByRole("link");

    // Clicking on each choose map button should enter the game
    for (const button of chooseMapButtons) {
      await user.click(button);

      // Player is first asked to find required characters
      const preGameMessage = await screen.findByRole("heading", {
        name: /find\sthese\scharacters/i,
      });
      expect(preGameMessage).toBeInTheDocument();

      // Click main menu button to go back and test next choose map button
      const mainMenuButton = await screen.findByRole("link", {
        name: /main\smenu/i,
      });
      await user.click(mainMenuButton);
    }

  });
});
