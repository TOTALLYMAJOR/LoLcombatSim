import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import LeagueLobbyDesignCanvas from "./LeagueLobbyDesignCanvas";

vi.mock("recharts", async () => {
  const React = await import("react");
  const Chart = ({ children }: { children?: React.ReactNode }) => <div data-testid="chart">{children}</div>;
  const Primitive = () => null;

  return {
    Area: Primitive,
    AreaChart: Chart,
    CartesianGrid: Primitive,
    Line: Primitive,
    LineChart: Chart,
    ResponsiveContainer: Chart,
    Tooltip: Primitive,
    XAxis: Primitive,
    YAxis: Primitive
  };
});

describe("LeagueLobbyDesignCanvas", () => {
  it("renders the command center shell", () => {
    render(<LeagueLobbyDesignCanvas />);

    expect(screen.getByRole("heading", { name: /good morning, olivia/i })).toBeInTheDocument();
    expect(screen.getByText(/action queue/i)).toBeInTheDocument();
  });

  it("opens a labelled action plan dialog and closes it with Escape", async () => {
    render(<LeagueLobbyDesignCanvas />);

    fireEvent.click(screen.getAllByRole("button", { name: /assign staff/i })[0]);

    expect(await screen.findByRole("dialog", { name: /assign staff/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("dismisses an action without opening a dialog", async () => {
    render(<LeagueLobbyDesignCanvas />);

    const actionRow = screen.getByText(/job blocked: smith wedding setup/i).closest("[data-action-id]");
    if (!actionRow) throw new Error("Expected the Smith wedding action row to render.");

    fireEvent.click(within(actionRow as HTMLElement).getByRole("button", { name: /dismiss job blocked: smith wedding setup/i }));

    await waitFor(() => expect(screen.queryByText(/job blocked: smith wedding setup/i)).not.toBeInTheDocument());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows champion icon buttons and updates the combat summary when one is selected", () => {
    const { container } = render(<LeagueLobbyDesignCanvas />);

    const championPicker = screen.getByRole("group", { name: /champion icons/i });
    const expectedChampions = [
      "Jinx",
      "Vayne",
      "Ezreal",
      "Caitlyn",
      "Kai'Sa",
      "Ashe",
      "Draven",
      "Lucian",
      "Miss Fortune",
      "Samira",
      "Tristana",
      "Twitch",
      "Varus",
      "Xayah",
      "Zeri"
    ];

    for (const championName of expectedChampions) {
      expect(within(championPicker).getByRole("button", { name: `Select ${championName}` })).toBeInTheDocument();
    }
    expect(container.querySelector('img[src*="/Jinx.png"]')).toBeInTheDocument();
    expect(screen.getAllByText("JX")).toHaveLength(2);

    fireEvent.click(within(championPicker).getByRole("button", { name: /select vayne/i }));

    expect(screen.getByRole("button", { name: /select vayne/i })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: /vayne/i })).toBeInTheDocument();
    expect(container.querySelector('img[src*="/Vayne.png"]')).toBeInTheDocument();
    expect(screen.getAllByText("VN")).toHaveLength(2);
  });

  it("explains the winning combat build with timeline, duel, and counter advice", () => {
    render(<LeagueLobbyDesignCanvas />);

    expect(screen.getByText(/why this build wins/i)).toBeInTheDocument();
    expect(screen.getByText(/damage timeline/i)).toBeInTheDocument();
    expect(screen.getByText(/^build duel$/i)).toBeInTheDocument();
    expect(screen.getByText(/counter-build advisor/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^target$/i), { target: { value: "tank" } });

    expect(screen.getByText(/armor stacking detected/i)).toBeInTheDocument();
  });

  it("lets users interrogate the combat intel deck through five interaction modes", () => {
    render(<LeagueLobbyDesignCanvas />);

    expect(screen.getByText(/intel deck/i)).toBeInTheDocument();
    expect(screen.getByText(/intent chips/i)).toBeInTheDocument();
    expect(screen.getByText(/what-if target lab/i)).toBeInTheDocument();
    expect(screen.getByText(/counter intel matrix/i)).toBeInTheDocument();
    expect(screen.getByText(/build duel arena/i)).toBeInTheDocument();
    expect(screen.getByText(/explainability lens/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /select anti-tank intent/i }));

    expect(screen.getByRole("button", { name: /select anti-tank intent/i })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByText(/current-hp and armor answer weighting/i).length).toBeGreaterThan(0);

    fireEvent.change(screen.getByLabelText(/target hp swing/i), { target: { value: "400" } });

    expect(screen.getByText(/\+400 HP/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /inspect on-hit/i }));

    expect(screen.getByText(/selected signal/i)).toBeInTheDocument();
    expect(screen.getAllByText(/on-hit/i).length).toBeGreaterThan(0);

    expect(screen.getByLabelText(/challenger build/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /show proc share lens/i }));

    expect(screen.getByRole("button", { name: /show proc share lens/i })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/dominant share/i)).toBeInTheDocument();
  });
});
