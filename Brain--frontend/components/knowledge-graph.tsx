"use client"

/**
 * KnowledgeGraph
 * D3 force-directed graph, draggable nodes, data from /graph.
 */
import { useEffect, useRef } from "react"
import * as d3 from "d3"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchGraph, type GraphEdge, type GraphNode } from "@/lib/api/graph"

export default function KnowledgeGraph() {
  const svgRef = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    let isMounted = true

    async function render() {
      let nodes: GraphNode[] = []
      let edges: GraphEdge[] = []

      try {
        const data = await fetchGraph()
        nodes = Array.isArray(data?.nodes) ? data.nodes : []
        edges = Array.isArray(data?.edges) ? data.edges : []
      } catch {
        nodes = [
          { id: "doc1", label: "Doc 1", group: "A" },
          { id: "topic", label: "Topic", group: "B" },
          { id: "doc2", label: "Doc 2", group: "A" },
        ]
        edges = [
          { source: "doc1", target: "topic" },
          { source: "doc2", target: "topic" },
        ]
      }

      if (!isMounted || !svgRef.current) return

      const width = svgRef.current.clientWidth
      const height = 360

      const svg = d3
        .select(svgRef.current)
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("width", "100%")
        .attr("height", height)

      svg.selectAll("*").remove()

      const sim = d3
        .forceSimulation(nodes as any)
        .force(
          "link",
          d3
            .forceLink(edges as any)
            .id((d: any) => d.id)
            .distance(90),
        )
        .force("charge", d3.forceManyBody().strength(-160))
        .force("center", d3.forceCenter(width / 2, height / 2))

      const link = svg
        .append("g")
        .attr("stroke", "var(--border)")
        .attr("stroke-opacity", 0.8)
        .selectAll("line")
        .data(edges as any)
        .join("line")
        .attr("stroke-width", 1.5)

      const drag = (simulation: d3.Simulation<any, undefined>) => {
        function dragstarted(event: any, d: any) {
          if (!event.active) simulation.alphaTarget(0.3).restart()
          d.fx = d.x
          d.fy = d.y
        }
        function dragged(event: any, d: any) {
          d.fx = event.x
          d.fy = event.y
        }
        function dragended(event: any, d: any) {
          if (!event.active) simulation.alphaTarget(0)
          d.fx = null
          d.fy = null
        }
        return d3.drag<SVGCircleElement, any>().on("start", dragstarted).on("drag", dragged).on("end", dragended)
      }

      const node = svg
        .append("g")
        .selectAll("g")
        .data(nodes as any)
        .join("g")
        .call(drag(sim))

      node
        .append("circle")
        .attr("r", 16)
        .attr("fill", (d: any) => (d.group === "A" ? "var(--secondary)" : "var(--primary)"))
        .attr("stroke", "white")
        .attr("stroke-width", 1.5)

      node
        .append("text")
        .text((d: any) => d.label)
        .attr("x", 20)
        .attr("y", 5)
        .attr("font-size", 12)
        .attr("fill", "var(--foreground)")

      sim.on("tick", () => {
        link
          .attr("x1", (d: any) => d.source.x)
          .attr("y1", (d: any) => d.source.y)
          .attr("x2", (d: any) => d.target.x)
          .attr("y2", (d: any) => d.target.y)

        node.attr("transform", (d: any) => `translate(${d.x},${d.y})`)
      })
    }

    render()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <Card className="shadow-md hover:shadow-lg transition">
      <CardHeader>
        <CardTitle className="text-primary">Knowledge Graph</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef} className="w-full rounded-lg bg-card" role="img" aria-label="Knowledge Graph Visualization" />
      </CardContent>
    </Card>
  )
}
