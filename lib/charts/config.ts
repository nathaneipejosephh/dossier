export const plotlyLayout: Record<string, unknown> = {
  paper_bgcolor: "transparent",
  plot_bgcolor: "transparent",
  font: {
    family: "Inter, system-ui, sans-serif",
    color: "#f5f0e8",
    size: 13,
  },
  xaxis: {
    gridcolor: "rgba(42, 42, 42, 0.5)",
    zerolinecolor: "#2a2a2a",
    tickfont: { color: "#a0a0a0" },
  },
  yaxis: {
    gridcolor: "rgba(42, 42, 42, 0.5)",
    zerolinecolor: "#2a2a2a",
    tickfont: { color: "#a0a0a0" },
    tickprefix: "$",
  },
  margin: { t: 40, r: 20, b: 50, l: 70 },
  hoverlabel: {
    bgcolor: "#141414",
    bordercolor: "#2a2a2a",
    font: { color: "#f5f0e8" },
  },
};

export const plotlyConfig: Record<string, unknown> = {
  displaylogo: false,
  responsive: true,
  modeBarButtonsToRemove: ["lasso2d", "select2d", "autoScale2d"],
};
