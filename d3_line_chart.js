import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";

export default {
    template: `<div ref="container"></div>`,
    props: {
        width: Number,
        height: Number,
        data: Array // Expected format: [{date: Date, value: Number}, ...]
    },
    mounted() {
        this.renderChart();
    },
    watch: {
        data() {
            this.renderChart();
        }
    },
    methods: {
        renderChart() {
            // const d3 = window.d3;
            if(!d3) {
                console.error("D3.js is not loaded.");
                return;
            }
            console.log("D3.js is loaded.", this.data);

            // get container
            const container = this.$refs.container;
            // Clear previous content
            container.innerHTML = '';
            
            // Declare the chart dimensions and margins.
            const width = this.width || 640;
            const height = this.height || 400;
            const marginTop = 20;
            const marginRight = 20;
            const marginBottom = 30;
            const marginLeft = 40;

            // Declare the x (horizontal position) scale.
            const x = d3.scaleUtc()
                .domain([new Date("2023-01-01"), new Date("2024-01-01")])
                .range([marginLeft, width - marginRight]);

            // Declare the y (vertical position) scale.
            const y = d3.scaleLinear()
                .domain([0, 100])
                .range([height - marginBottom, marginTop]);

            // Line generator function.
            const line = d3.line()
                .x(d => x(d.date))
                .y(d => y(d.value));

            // Create the SVG container.
            const svg = d3.create("svg")
                .attr("width", width)
                .attr("height", height);

            // Add the x-axis.
            svg.append("g")
                .attr("transform", `translate(0,${height - marginBottom})`)
                .call(d3.axisBottom(x));

            // Add the y-axis.
            svg.append("g")
                .attr("transform", `translate(${marginLeft},0)`)
                .call(d3.axisLeft(y));

            // Append the SVG element.
            container.append(svg.node());

            // Append a path for the line.
            svg.append("path")
                .attr("fill", "none")
                .attr("stroke", "steelblue")
                .attr("stroke-width", 1.5)
                .attr("d", line(this.data.map(d => ({date: new Date(d.date), value: d.value}))) || []);
        }  
    }
}