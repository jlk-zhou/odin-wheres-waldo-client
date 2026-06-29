import { setupServer } from "msw/node";
import { illustrationsHandlers } from "./illustrationsHandlers.js";
import { recordsHandlers } from "./recordsHandlers.js";

export const server = setupServer(...illustrationsHandlers, ...recordsHandlers);
