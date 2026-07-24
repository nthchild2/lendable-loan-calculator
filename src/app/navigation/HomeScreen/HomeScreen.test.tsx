import { fireEvent, render, screen } from "@testing-library/react-native";
import HomeScreen from "./HomeScreen";

describe("HomeScreen", () => {
  it("shows the default quote and no modal on load", async () => {
    await render(<HomeScreen />);

    expect(screen.getByText("£7,500.00")).toBeTruthy();
    expect(screen.queryByText("We'll email you your quote")).toBeNull();
  });

  it("opens the quote modal with the current quote when the button is pressed", async () => {
    await render(<HomeScreen />);

    await fireEvent.press(screen.getByRole("button", { name: "Get your quote »" }));

    expect(screen.getByText("We'll email you your quote")).toBeTruthy();
    expect(screen.getAllByText("£7,500.00").length).toBeGreaterThan(0);
    expect(screen.getAllByText("2½ years").length).toBeGreaterThan(0);
  });

  it("closes the quote modal when Close is pressed", async () => {
    await render(<HomeScreen />);

    await fireEvent.press(screen.getByRole("button", { name: "Get your quote »" }));
    await fireEvent.press(screen.getByRole("button", { name: "Close" }));

    expect(screen.queryByText("We'll email you your quote")).toBeNull();
  });
});
