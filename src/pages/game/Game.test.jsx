import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import delay from "../../util/delay.js";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../Routes.jsx";
import {
  render,
  screen,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import chooseRandom from "../../util/chooseRandom.js";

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

vi.mock(import("./components/MainGameArea.jsx"), () => ({
  default: vi.fn(({ onClick }) => {
    return (
      <>
        <div onClick={onClick}>
          <p>Main Game Area Mock</p>
        </div>
      </>
    );
  }),
}));

describe("Game Page", () => {
  beforeEach(async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/game"],
    });
    render(<RouterProvider router={router} />);
  });

  it("first prompts temporarily to find following characters", async () => {
    const findCharactersText = await screen.findByRole("heading", {
      name: /find\sthese\scharacters/i,
    });
    expect(findCharactersText).toBeInTheDocument();
    await waitForElementToBeRemoved(
      () =>
        screen.queryByRole("heading", {
          name: /find\sthese\scharacters/i,
        }),
      { timeout: 5000 },
    );
  });

  it("renders the main game area", async () => {
    const mainGameArea = await screen.findByText("Main Game Area Mock");
    expect(mainGameArea).toBeInTheDocument();
  });
});

describe("Game Mechanisms", () => {
  beforeEach(async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/game"],
    });
    render(<RouterProvider router={router} />);

    // Wait for the initial prompting message to disappear
    const findCharactersText = await screen.findByRole("heading", {
      name: /find\sthese\scharacters/i,
    });
    expect(findCharactersText).toBeInTheDocument();
    await waitForElementToBeRemoved(
      () =>
        screen.queryByRole("heading", {
          name: /find\sthese\scharacters/i,
        }),
      {
        timeout: 5000,
      },
    );
  });

  it("toggles the character picking menu when clicking on the main game area", async () => {
    const user = userEvent.setup();

    // Click on the map to pretend to "find Waldo"
    const mainGameArea = await screen.findByText("Main Game Area Mock");
    await user.click(mainGameArea);

    // A menu should appear for identifying the character meant to be found
    const characterList = screen.getByRole("list");
    expect(characterList).toBeInTheDocument();

    // Clicking the map should turn the menu off
    await user.click(mainGameArea);
    expect(characterList).not.toBeInTheDocument();
  });

  it("toggles off the character menu when itself is clicked on", async () => {
    const user = userEvent.setup(); 

    // Again, make the character list appear
    const mainGameArea = await screen.findByText("Main Game Area Mock");
    await user.click(mainGameArea);
    const characterList = screen.getByRole("list");
    expect(characterList).toBeInTheDocument(); 

    // Choosing any random character should turn it off
    const characters = within(characterList).getAllByRole("listitem"); 
    const randomCharacter = chooseRandom(characters); 
    await user.click(randomCharacter); 
    expect(characterList).not.toBeInTheDocument(); 
  }) 
});
