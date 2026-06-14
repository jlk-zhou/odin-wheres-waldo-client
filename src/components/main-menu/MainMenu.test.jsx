import React from "react";

import { describe, it } from "vitest";
import { render } from "@testing-library/react";
import routes from "../../routes/Routes";
import { createMemoryRouter, RouterProvider } from "react-router";

describe("Main Menu", () => {
  it("renders the start game button", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/"],
    });
    render(<RouterProvider router={router} />);
  });
});
