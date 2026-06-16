import React from "react";

import { beforeEach, describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import routes from "../../routes/Routes";
import { createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import getIllustrations from "../../api/getIllustrations.js";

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

describe("Main Menu", () => {
  // Situate app at Main Menu page before each test
  beforeEach(() => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/"],
    });
    render(<RouterProvider router={router} />);
  });

  it("fetches illustration data upon start", async () => {
    expect(getIllustrations).toHaveBeenCalled();
  });

  it("renders the loading page initially", () => {
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("renders a 'Start Game' button that redirects to 'Choose Map' page on click", async () => {
    const user = userEvent.setup();

    const startGameButton = await screen.findByRole("link", {
      name: /start\sgame/i,
    });
    expect(startGameButton).toBeInTheDocument();

    await user.click(startGameButton);

    const chooseMapText = await screen.findByText(
      /choose\s(?:\byour\b\s|\ba\b\s)?map/i,
    );
    expect(chooseMapText).toBeInTheDocument();
  });

  it("renders a 'Leader Board' button that redirects to its page on click", async () => {
    const user = userEvent.setup();

    const leaderBoardButton = await screen.findByRole("link", {
      name: /leader\s?board/i,
    });
    expect(leaderBoardButton).toBeInTheDocument();

    await user.click(leaderBoardButton);
    // expect(screen.getByText(/leader\s?board/i)).toBeInTheDocument();
  });

  it("renders the 'How To Play' button that redirects to its page on click", async () => {
    const user = userEvent.setup();

    const howToButton = await screen.findByRole("link", {
      name: /how\sto(?:\s\bplay\b)?/i,
    });
    expect(howToButton).toBeInTheDocument();

    await user.click(howToButton);
    expect(screen.getByText(/how\sto(?:\s\bplay\b)?/i)).toBeInTheDocument();
  });
});
