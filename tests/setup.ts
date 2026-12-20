import "@testing-library/jest-dom";
import { toHaveNoViolations } from "jest-axe";

expect.extend(toHaveNoViolations);

// O jsdom não implementa estas funções do navegador.
beforeEach(() => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  Element.prototype.scrollIntoView = jest.fn();
  performance.getEntriesByType = jest.fn().mockReturnValue([]);
  document.documentElement.removeAttribute("style");
});
