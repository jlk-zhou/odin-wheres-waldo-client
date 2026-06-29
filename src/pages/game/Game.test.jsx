import React from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../Routes.jsx";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import chooseRandom from "../../util/chooseRandom.js";

describe("Game Page", () => {
  beforeEach(async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/choose-map"],
    });
    render(<RouterProvider router={router} />);
    const user = userEvent.setup();

    const chooseMapMenu = await screen.findByRole("list");
    const chooseMapButtons = within(chooseMapMenu).getAllByRole("link");
    const chooseMapButton = chooseRandom(chooseMapButtons);

    await user.click(chooseMapButton);
  });

  it("prompts to find specific characters before allowing player to enter main game area", async () => {
    const user = userEvent.setup();

    const findCharactersText = await screen.findByRole("heading", {
      name: /find\sthese\scharacters/i,
    });
    expect(findCharactersText).toBeInTheDocument();

    const goButton = screen.getByRole("button", { name: /go/i });
    await user.click(goButton);

    const mainGameArea = await screen.getByAltText("RoboTown");
    expect(mainGameArea).toBeInTheDocument();
  });

  it("displays a found status bar for characters", async () => {
    const user = userEvent.setup();
    const goButton = await screen.findByRole("button", { name: /go/i });
    await user.click(goButton);

    const foundCharactersBar = screen.getAllByAltText(/is-(?:\w+)-found/i);
    foundCharactersBar.forEach((character) =>
      expect(character).toBeInTheDocument(),
    );
  });

  it("displays a stopwatch", async () => {
    const user = userEvent.setup();
    const goButton = screen.getByRole("button", { name: /go/i });
    await user.click(goButton);

    const stopwatch = screen.getByText(/^\d\d:\d\d:\d\d$/);
    expect(stopwatch).toBeInTheDocument();
  });
});

describe("Game Mechanisms", () => {
  beforeEach(async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/choose-map"],
    });
    render(<RouterProvider router={router} />);
    const user = userEvent.setup();

    const chooseMapMenu = await screen.findByRole("list");
    const chooseMapButtons = within(chooseMapMenu).getAllByRole("link");
    const chooseMapButton = chooseRandom(chooseMapButtons);

    await user.click(chooseMapButton);

    const goButton = screen.getByRole("button", { name: /go/i });
    await user.click(goButton);
  });

  it("toggles the character picking menu when clicking on the main game area", async () => {
    const user = userEvent.setup();

    // Click on the map to pretend to "find Waldo"
    const mapImage = await screen.findByAltText("RoboTown");
    const mainGameArea = mapImage.closest("div");
    await user.click(mainGameArea);

    // A menu should appear for identifying the character meant to be found
    const characterList = screen.getAllByAltText(/choose-/i);
    characterList.forEach((character) => expect(character).toBeInTheDocument());

    // Clicking on the main game area should toggle off the character list
    await user.click(mainGameArea);

    const characterListOff = screen.queryAllByAltText(/choose-/i);
    expect(characterListOff).toHaveLength(0);
  });

  it("toggles off the character menu when itself is clicked on", async () => {
    const user = userEvent.setup();

    // Again, make the character list appear
    const mapImage = await screen.findByAltText("RoboTown");
    const mainGameArea = mapImage.closest("div");
    await user.click(mainGameArea);
    const characterList = screen.getAllByAltText(/choose-/i);
    characterList.forEach((character) => expect(character).toBeInTheDocument());

    // Choosing any random character should turn it off
    const randomCharacter = chooseRandom(characterList).closest("button");
    await user.click(randomCharacter);

    const characterListOff = screen.queryAllByAltText(/choose-/i);
    expect(characterListOff).toHaveLength(0);
  });
});
