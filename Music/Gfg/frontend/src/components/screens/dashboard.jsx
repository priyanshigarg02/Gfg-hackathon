import { useState, useEffect, useRef } from "react";
import "../styles/dashboard.css";
import * as d3 from "d3";

export default function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const svgRef = useRef();

  const fetchChart = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }

    setLoading(true);
    setData(null);

    try {
      const res = await fetch("http://localhost:3000/api/generate-dashboard", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const result = await res.json();
setData(result);
    } catch (err) {
      console.error(err);
      alert("Error fetching chart");
    }

    setLoading(false);
  };

  //D3 Chart Render
 useEffect(() => {
  if (!data) return;

  const svg = d3.select(svgRef.current);
  svg.selectAll("*").remove();

  const chartData = data.data;
  const xKey = data.xAxis;
  const yKey = data.yAxis;

  const width = svgRef.current.parentElement.clientWidth;
  const height = 350;
  const margin = { top: 30, right: 30, bottom: 50, left: 60 };

  svg.attr("width", width).attr("height", height);

  // ================= BAR CHART =================
  if (data.chartType === "bar") {
    const x = d3
      .scaleBand()
      .domain(chartData.map((d) => d[xKey]))
      .range([margin.left, width - margin.right])
      .padding(0.4);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(chartData, (d) => d[yKey])])
      .nice()
      .range([height - margin.bottom, margin.top]);

    svg.selectAll("rect")
      .data(chartData)
      .enter()
      .append("rect")
      .attr("x", (d) => x(d[xKey]))
      .attr("y", (d) => y(d[yKey]))
      .attr("width", x.bandwidth())
      .attr("height", (d) => height - margin.bottom - y(d[yKey]))
      .attr("fill", "#7F19E6");

    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));
  }

  // ================= LINE CHART =================
  else if (data.chartType === "line") {
    const x = d3
      .scalePoint()
      .domain(chartData.map((d) => d[xKey]))
      .range([margin.left, width - margin.right]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(chartData, (d) => d[yKey])])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const line = d3.line()
      .x((d) => x(d[xKey]))
      .y((d) => y(d[yKey]));

    svg.append("path")
      .datum(chartData)
      .attr("fill", "none")
      .attr("stroke", "#7F19E6")
      .attr("stroke-width", 2)
      .attr("d", line);

    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));
  }

  // ================= PIE CHART =================
  else if (data.chartType === "pie") {
    const radius = Math.min(width, height) / 2 - 20;

    const pie = d3.pie().value((d) => d[yKey]);
    const arc = d3.arc().innerRadius(0).outerRadius(radius);

    const g = svg.append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    g.selectAll("path")
      .data(pie(chartData))
      .enter()
      .append("path")
      .attr("d", arc)
      .attr("fill", (d, i) => color(i));
  }

}, [data]);

  return (
    <div className="dashboard">
      <h1 className="dash-title">Mini BI Dashboard</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your query (e.g. sales by month)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button onClick={fetchChart}>Generate</button>
      </div>

      {loading && <div className="loader"></div>}

      {!loading && data && (
        <div className="chart-container">
          <svg ref={svgRef}></svg>
        </div>
      )}
      {data && (
  <>
    <h2 className="chart-title">{data.title}</h2>
    <p className="chart-insight">{data.insight}</p>
  </>
)}
    </div>
  );
}