import React from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../Routes.jsx";
import { render, screen, waitFor, within } from "@testing-library/react";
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

    const goButton = await screen.findByRole("button", { name: /go/i });
    await user.click(goButton);

    const duringGame = await screen.getByAltText("RoboTown");
    expect(duringGame).toBeInTheDocument();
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
    const goButton = await screen.findByRole("button", { name: /go/i });
    await user.click(goButton);

    const stopwatchRegex = /^\d\d:\d\d(?::\d\d)?$/;
    const stopwatch = screen.getByText(
      (_, element) =>
        element.matches("p") && stopwatchRegex.test(element.textContent),
    );
    expect(stopwatch).toBeInTheDocument();
  });

  it("displays a section for artist credit", async () => {
    const user = userEvent.setup();
    const goButton = await screen.findByRole("button", { name: /go/i });
    await user.click(goButton);

    const artistName = screen.getByText(/(artist|artwork)/i);
    expect(artistName).toBeInTheDocument();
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

    const goButton = await screen.findByRole("button", { name: /go/i });
    await user.click(goButton);
  });

  it("toggles the character picking menu when clicking on the main game area", async () => {
    const user = userEvent.setup();

    // Click on the map to pretend to "find Waldo"
    const mapImage = await screen.findByAltText("RoboTown");
    await user.click(mapImage);

    // A menu should appear for identifying the character meant to be found
    const characterList = screen.getAllByAltText(/choose-/i);
    characterList.forEach((character) => expect(character).toBeInTheDocument());

    // Clicking on the main game area should toggle off the character list
    await user.click(mapImage);

    const characterListOff = screen.queryAllByAltText(/choose-/i);
    expect(characterListOff).toHaveLength(0);
  });

  it("toggles off the character menu when itself is clicked on", async () => {
    const user = userEvent.setup();

    // Again, make the character list appear
    const mapImage = await screen.findByAltText("RoboTown");
    await user.click(mapImage);
    const characterList = screen.getAllByAltText(/choose-/i);
    characterList.forEach((character) => expect(character).toBeInTheDocument());

    // Choosing any random character should turn it off
    const randomCharacter = chooseRandom(characterList).closest("button");
    await user.click(randomCharacter);

    await waitFor(() => {
      expect(screen.queryAllByAltText(/choose-/i)).toHaveLength(0); 
    })
  });

  it("displays a focus sign on target when character selector is toggled on", async () => {
    const user = userEvent.setup();

    // Click on the map to pretend to "find Waldo"
    const mapImage = await screen.findByAltText("RoboTown");
    await user.click(mapImage);

    const focusSign = screen.getByAltText("focused target");
    expect(focusSign).toBeInTheDocument();
  });
});
